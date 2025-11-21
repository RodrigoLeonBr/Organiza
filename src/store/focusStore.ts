import { create } from 'zustand';
import type { FocusSession } from '../types';

interface FocusState {
    currentSession: FocusSession | null;
    history: FocusSession[];
    isLoading: boolean;
    error: string | null;
    timerState: 'idle' | 'running' | 'paused';
    timeLeft: number; // in seconds

    startSession: (type: FocusSession['session_type'], durationMinutes: number, taskId?: string) => void;
    pauseSession: () => void;
    resumeSession: () => void;
    stopSession: () => Promise<void>;
    tick: () => void;
    fetchHistory: () => Promise<void>;
}

export const useFocusStore = create<FocusState>((set, get) => ({
    currentSession: null,
    history: [],
    isLoading: false,
    error: null,
    timerState: 'idle',
    timeLeft: 25 * 60,

    startSession: (type, durationMinutes, taskId) => {
        const session: FocusSession = {
            id: crypto.randomUUID(),
            user_id: 'demo-user-id',
            task_id: taskId,
            session_type: type,
            planned_duration: durationMinutes,
            actual_duration: 0,
            start_time: new Date().toISOString(),
            completed: false,
            interruptions: 0,
            created_at: new Date().toISOString(),
        };

        set({
            currentSession: session,
            timerState: 'running',
            timeLeft: durationMinutes * 60,
        });
    },

    pauseSession: () => {
        set({ timerState: 'paused' });
    },

    resumeSession: () => {
        set({ timerState: 'running' });
    },

    stopSession: async () => {
        const { currentSession, timeLeft } = get();
        if (!currentSession) return;

        const actualDuration = (currentSession.planned_duration * 60) - timeLeft;
        const completed = timeLeft === 0;

        const completedSession = {
            ...currentSession,
            end_time: new Date().toISOString(),
            actual_duration: actualDuration,
            completed,
        };

        set({ isLoading: true });
        try {
            // Save to backend
            const response = await fetch('http://localhost:3000/api/focus-sessions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(completedSession),
            });

            if (response.ok) {
                set((state) => ({
                    history: [completedSession, ...state.history],
                    currentSession: null,
                    timerState: 'idle',
                    timeLeft: 25 * 60, // Reset to default
                }));
            }
        } catch (error: any) {
            console.error('Failed to save session', error);
            // Still reset local state
            set({ currentSession: null, timerState: 'idle' });
        } finally {
            set({ isLoading: false });
        }
    },

    tick: () => {
        const { timeLeft, timerState, stopSession } = get();
        if (timerState === 'running') {
            if (timeLeft > 0) {
                set({ timeLeft: timeLeft - 1 });
            } else {
                stopSession();
            }
        }
    },

    fetchHistory: async () => {
        set({ isLoading: true });
        try {
            const response = await fetch('http://localhost:3000/api/focus-sessions');
            if (response.ok) {
                const data = await response.json();
                set({ history: data });
            }
        } catch (error) {
            console.error('Failed to fetch history', error);
        } finally {
            set({ isLoading: false });
        }
    },
}));
