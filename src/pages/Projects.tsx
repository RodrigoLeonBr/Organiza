import React, { useEffect, useState } from 'react';
import { useTaskStore } from '../store/taskStore';
import { TaskKanban } from '../components/tasks/TaskKanban';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { CategoryManager } from '../components/tasks/CategoryManager';
import { Plus, Filter, Tag } from 'lucide-react';
import type { Task } from '../types';

export const Projects: React.FC = () => {
    const { fetchTasks, isLoading, filters } = useTaskStore();
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | undefined>();
    const [showFilters, setShowFilters] = useState(false);
    const [showCategoryManager, setShowCategoryManager] = useState(false);
    const [defaultStatus, setDefaultStatus] = useState<Task['status']>('pending');

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    useEffect(() => {
        // Refetch when filters change
        if (filters) {
            fetchTasks();
        }
    }, [filters.status, filters.priority, filters.category_id, filters.sort_by, filters.sort_order]);

    const handleAddTask = (status?: Task['status']) => {
        setDefaultStatus(status || 'pending');
        setEditingTask(undefined);
        setShowTaskForm(true);
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setShowTaskForm(true);
    };

    const handleSaveTask = () => {
        setShowTaskForm(false);
        setEditingTask(undefined);
        fetchTasks();
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Projetos & Tarefas</h1>
                    <p className="text-slate-500">Gerencie seu fluxo de trabalho no Sistema RITMO.</p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => setShowCategoryManager(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                        <Tag size={18} />
                        <span>Categorias</span>
                    </button>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                        <Filter size={18} />
                        <span>Filtrar</span>
                    </button>
                    <button
                        onClick={() => handleAddTask()}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                    >
                        <Plus size={18} />
                        <span>Nova Tarefa</span>
                    </button>
                </div>
            </div>

            {showFilters && <TaskFilters />}

            {isLoading ? (
                <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : (
                <TaskKanban onAddTask={handleAddTask} onEditTask={handleEditTask} />
            )}

            {showTaskForm && (
                <TaskForm
                    task={editingTask}
                    defaultStatus={defaultStatus}
                    onClose={() => {
                        setShowTaskForm(false);
                        setEditingTask(undefined);
                    }}
                    onSave={handleSaveTask}
                />
            )}

            {showCategoryManager && (
                <CategoryManager onClose={() => setShowCategoryManager(false)} />
            )}
        </div>
    );
};
