import { create } from 'zustand';
import type { Habit } from '../types';

interface HabitState {
    habits: Habit[];
    isLoading: boolean;
    error: string | null;
    fetchHabits: () => Promise<void>;
    addHabit: (habit: Partial<Habit>) => Promise<void>;
    incrementStreak: (id: string) => Promise<void>;
}

export const useHabitStore = create<HabitState>((set) => ({
    habits: [],
    isLoading: false,
    error: null,

    fetchHabits: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch('http://localhost:3000/api/habits');
            if (!response.ok) throw new Error('Failed to fetch habits');
            const data = await response.json();
            set({ habits: data });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    addHabit: async (habit) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch('http://localhost:3000/api/habits', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...habit,
                    id: crypto.randomUUID(),
                    user_id: 'demo-user-id',
                    created_at: new Date().toISOString()
                }),
            });
            if (!response.ok) throw new Error('Failed to add habit');
            const newHabit = await response.json();
            set((state) => ({ habits: [newHabit, ...state.habits] }));
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    incrementStreak: async (id) => {
        // Optimistic update
        set((state) => ({
            habits: state.habits.map((h) =>
                h.id === id ? { ...h, current_streak: h.current_streak + 1 } : h
            ),
        }));
        // Backend call would go here
    },
}));
