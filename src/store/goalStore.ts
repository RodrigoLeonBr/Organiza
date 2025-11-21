import { create } from 'zustand';
import type { Goal } from '../types';

interface GoalState {
    goals: Goal[];
    isLoading: boolean;
    error: string | null;
    fetchGoals: () => Promise<void>;
    addGoal: (goal: Partial<Goal>) => Promise<void>;
    updateProgress: (id: string, value: number) => Promise<void>;
}

export const useGoalStore = create<GoalState>((set) => ({
    goals: [],
    isLoading: false,
    error: null,

    fetchGoals: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch('http://localhost:3000/api/goals');
            if (!response.ok) throw new Error('Failed to fetch goals');
            const data = await response.json();
            set({ goals: data });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    addGoal: async (goal) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch('http://localhost:3000/api/goals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...goal,
                    id: crypto.randomUUID(),
                    user_id: 'demo-user-id',
                    created_at: new Date().toISOString(),
                    current_value: 0,
                    progress_percentage: 0,
                    status: 'active'
                }),
            });
            if (!response.ok) throw new Error('Failed to add goal');
            const newGoal = await response.json();
            set((state) => ({ goals: [newGoal, ...state.goals] }));
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    updateProgress: async (id, value) => {
        // Optimistic update
        set((state) => ({
            goals: state.goals.map((g) => {
                if (g.id === id) {
                    const progress = Math.min(100, (value / g.target_value) * 100);
                    return { ...g, current_value: value, progress_percentage: progress };
                }
                return g;
            }),
        }));
        // Backend call would go here
    },
}));
