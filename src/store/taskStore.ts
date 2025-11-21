import { create } from 'zustand';
import type { Task } from '../types';
import { fetchWithAuth } from '../utils/api';

interface TaskFilters {
    status?: Task['status'];
    priority?: Task['priority'];
    category_id?: string;
    due_date_from?: string;
    due_date_to?: string;
    sort_by?: 'created_at' | 'due_date' | 'priority' | 'title' | 'updated_at';
    sort_order?: 'asc' | 'desc';
    page?: number;
    limit?: number;
}

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    filters: TaskFilters;
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    } | null;
    fetchTasks: (filters?: TaskFilters) => Promise<void>;
    fetchTask: (id: string) => Promise<Task | null>;
    addTask: (task: Partial<Task>) => Promise<Task | null>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<Task | null>;
    deleteTask: (id: string) => Promise<void>;
    updateTaskStatus: (id: string, status: Task['status']) => Promise<void>;
    reorderTasks: (tasks: Array<{ id: string; position: number }>) => Promise<void>;
    setFilters: (filters: Partial<TaskFilters>) => void;
    clearFilters: () => void;
}

const defaultFilters: TaskFilters = {
    sort_by: 'created_at',
    sort_order: 'desc',
    page: 1,
    limit: 20,
};

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    isLoading: false,
    error: null,
    filters: defaultFilters,
    pagination: null,

    fetchTasks: async (filters) => {
        set({ isLoading: true, error: null });
        try {
            const currentFilters = filters || get().filters;
            const queryParams = new URLSearchParams();

            Object.entries(currentFilters).forEach(([key, value]) => {
                if (value !== undefined && value !== null && value !== '') {
                    queryParams.append(key, String(value));
                }
            });

            const response = await fetchWithAuth(`/tasks?${queryParams.toString()}`);
            if (!response.ok) throw new Error('Failed to fetch tasks');
            
            const data = await response.json();
            set({
                tasks: data.tasks || data,
                pagination: data.pagination || null,
                filters: currentFilters,
            });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    fetchTask: async (id: string) => {
        try {
            const response = await fetchWithAuth(`/tasks/${id}`);
            if (!response.ok) throw new Error('Failed to fetch task');
            const task = await response.json();
            return task;
        } catch (error: any) {
            set({ error: error.message });
            return null;
        }
    },

    addTask: async (task) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetchWithAuth('/tasks', {
                method: 'POST',
                body: JSON.stringify(task),
            });
            if (!response.ok) throw new Error('Failed to add task');
            const newTask = await response.json();
            set((state) => ({ tasks: [newTask, ...state.tasks] }));
            return newTask;
        } catch (error: any) {
            set({ error: error.message });
            return null;
        } finally {
            set({ isLoading: false });
        }
    },

    updateTask: async (id, updates) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetchWithAuth(`/tasks/${id}`, {
                method: 'PATCH',
                body: JSON.stringify(updates),
            });
            if (!response.ok) throw new Error('Failed to update task');
            const updatedTask = await response.json();
            set((state) => ({
                tasks: state.tasks.map((t) => (t.id === id ? updatedTask : t)),
            }));
            return updatedTask;
        } catch (error: any) {
            set({ error: error.message });
            return null;
        } finally {
            set({ isLoading: false });
        }
    },

    deleteTask: async (id) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetchWithAuth(`/tasks/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Failed to delete task');
            set((state) => ({
                tasks: state.tasks.filter((t) => t.id !== id),
            }));
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    updateTaskStatus: async (id, status) => {
        // Optimistic update
        set((state) => ({
            tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
        }));

        try {
            const response = await fetchWithAuth(`/tasks/${id}/status`, {
                method: 'PATCH',
                body: JSON.stringify({ status }),
            });
            if (!response.ok) throw new Error('Failed to update task status');
            const updatedTask = await response.json();
            set((state) => ({
                tasks: state.tasks.map((t) => (t.id === id ? updatedTask : t)),
            }));
        } catch (error: any) {
            // Revert on failure
            set((state) => ({
                tasks: state.tasks.map((t) => {
                    if (t.id === id) {
                        // Revert to previous status - we'd need to store it, but for now just refetch
                        return t;
                    }
                    return t;
                }),
            }));
            set({ error: error.message });
            // Refetch to get correct state
            get().fetchTasks();
        }
    },

    reorderTasks: async (tasks) => {
        try {
            const response = await fetchWithAuth('/tasks/reorder', {
                method: 'PUT',
                body: JSON.stringify({ tasks }),
            });
            if (!response.ok) throw new Error('Failed to reorder tasks');
        } catch (error: any) {
            set({ error: error.message });
        }
    },

    setFilters: (newFilters) => {
        set((state) => ({
            filters: { ...state.filters, ...newFilters },
        }));
    },

    clearFilters: () => {
        set({ filters: defaultFilters });
    },
}));
