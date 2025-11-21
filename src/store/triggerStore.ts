import { create } from 'zustand';
import type { Trigger } from '../types';

interface TriggerState {
    triggers: Trigger[];
    isLoading: boolean;
    error: string | null;
    fetchTriggers: () => Promise<void>;
    addTrigger: (trigger: Partial<Trigger>) => Promise<void>;
    toggleTrigger: (id: string) => Promise<void>;
}

export const useTriggerStore = create<TriggerState>((set) => ({
    triggers: [],
    isLoading: false,
    error: null,

    fetchTriggers: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch('http://localhost:3000/api/triggers');
            if (!response.ok) throw new Error('Failed to fetch triggers');
            const data = await response.json();
            set({ triggers: data });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    addTrigger: async (trigger) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch('http://localhost:3000/api/triggers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...trigger,
                    id: crypto.randomUUID(),
                    user_id: 'demo-user-id',
                    is_active: true,
                    created_at: new Date().toISOString()
                }),
            });
            if (!response.ok) throw new Error('Failed to add trigger');
            const newTrigger = await response.json();
            set((state) => ({ triggers: [newTrigger, ...state.triggers] }));
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    toggleTrigger: async (id) => {
        // Optimistic update
        set((state) => ({
            triggers: state.triggers.map((t) =>
                t.id === id ? { ...t, is_active: !t.is_active } : t
            ),
        }));
        // Backend call would go here
    },
}));
