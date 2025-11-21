import { create } from 'zustand';
import type { TaskCategory } from '../types';
import { fetchWithAuth } from '../utils/api';

interface CategoryState {
    categories: TaskCategory[];
    isLoading: boolean;
    error: string | null;
    fetchCategories: () => Promise<void>;
    fetchCategory: (id: string) => Promise<TaskCategory | null>;
    addCategory: (category: Partial<TaskCategory>) => Promise<TaskCategory | null>;
    updateCategory: (id: string, updates: Partial<TaskCategory>) => Promise<TaskCategory | null>;
    deleteCategory: (id: string) => Promise<void>;
}

export const useCategoryStore = create<CategoryState>((set) => ({
    categories: [],
    isLoading: false,
    error: null,

    fetchCategories: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetchWithAuth('/task-categories');
            if (!response.ok) throw new Error('Failed to fetch categories');
            const data = await response.json();
            set({ categories: data });
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },

    fetchCategory: async (id: string) => {
        try {
            const response = await fetchWithAuth(`/task-categories/${id}`);
            if (!response.ok) throw new Error('Failed to fetch category');
            const category = await response.json();
            return category;
        } catch (error: any) {
            set({ error: error.message });
            return null;
        }
    },

    addCategory: async (category) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetchWithAuth('/task-categories', {
                method: 'POST',
                body: JSON.stringify(category),
            });
            if (!response.ok) throw new Error('Failed to add category');
            const newCategory = await response.json();
            set((state) => ({ categories: [...state.categories, newCategory] }));
            return newCategory;
        } catch (error: any) {
            set({ error: error.message });
            return null;
        } finally {
            set({ isLoading: false });
        }
    },

    updateCategory: async (id, updates) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetchWithAuth(`/task-categories/${id}`, {
                method: 'PUT',
                body: JSON.stringify(updates),
            });
            if (!response.ok) throw new Error('Failed to update category');
            const updatedCategory = await response.json();
            set((state) => ({
                categories: state.categories.map((c) => (c.id === id ? updatedCategory : c)),
            }));
            return updatedCategory;
        } catch (error: any) {
            set({ error: error.message });
            return null;
        } finally {
            set({ isLoading: false });
        }
    },

    deleteCategory: async (id) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetchWithAuth(`/task-categories/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) throw new Error('Failed to delete category');
            set((state) => ({
                categories: state.categories.filter((c) => c.id !== id),
            }));
        } catch (error: any) {
            set({ error: error.message });
        } finally {
            set({ isLoading: false });
        }
    },
}));

