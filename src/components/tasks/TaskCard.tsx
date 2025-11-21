import React, { useState } from 'react';
import type { Task } from '../../types';
import { Calendar, Clock, Tag, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { useTaskStore } from '../../store/taskStore';

interface TaskCardProps {
    task: Task;
    onEdit?: (task: Task) => void;
    showActions?: boolean;
}

const priorityColors = {
    low: 'bg-blue-100 text-blue-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-orange-100 text-orange-700',
    urgent: 'bg-red-100 text-red-700',
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, showActions = true }) => {
    const { deleteTask } = useTaskStore();
    const [showMenu, setShowMenu] = useState(false);

    const handleDelete = async () => {
        if (confirm('Tem certeza que deseja deletar esta tarefa?')) {
            await deleteTask(task.id);
        }
        setShowMenu(false);
    };

    const handleEdit = () => {
        if (onEdit) {
            onEdit(task);
        }
        setShowMenu(false);
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing group relative">
            <div className="flex justify-between items-start mb-2">
                <span className={clsx('text-xs font-semibold px-2 py-1 rounded-full', priorityColors[task.priority] || priorityColors.medium)}>
                    {task.priority.toUpperCase()}
                </span>
                {showActions && (
                    <div className="relative">
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <MoreVertical size={16} />
                        </button>
                        {showMenu && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowMenu(false)}
                                />
                                <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-slate-200 z-20 min-w-[120px]">
                                    <button
                                        onClick={handleEdit}
                                        className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2 rounded-t-lg"
                                    >
                                        <Edit2 size={14} />
                                        Editar
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 rounded-b-lg"
                                    >
                                        <Trash2 size={14} />
                                        Deletar
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>

            <h3 className="font-medium text-slate-800 mb-2 line-clamp-2">{task.title}</h3>

            {task.description && (
                <p className="text-sm text-slate-500 mb-3 line-clamp-2">{task.description}</p>
            )}

            <div className="flex items-center gap-3 text-xs text-slate-400 mt-auto">
                {task.due_date && (
                    <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{new Date(task.due_date).toLocaleDateString()}</span>
                    </div>
                )}
                {task.estimated_duration && (
                    <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{task.estimated_duration}m</span>
                    </div>
                )}
            </div>

            {task.tags && task.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                    {task.tags.map((tag, index) => (
                        <span key={index} className="flex items-center gap-1 text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                            <Tag size={10} />
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};
