import React from 'react';
import { Filter, X } from 'lucide-react';
import { useTaskStore } from '../../store/taskStore';
import { useCategoryStore } from '../../store/categoryStore';
import type { Task } from '../../types';

export const TaskFilters: React.FC = () => {
    const { filters, setFilters, clearFilters } = useTaskStore();
    const { categories, fetchCategories } = useCategoryStore();

    React.useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const hasActiveFilters = 
        filters.status || 
        filters.priority || 
        filters.category_id || 
        filters.due_date_from || 
        filters.due_date_to;

    const priorityOptions = [
        { value: 'low', label: 'Baixa' },
        { value: 'medium', label: 'Média' },
        { value: 'high', label: 'Alta' },
        { value: 'urgent', label: 'Urgente' },
    ];

    const statusOptions = [
        { value: 'pending', label: 'A Fazer' },
        { value: 'in_progress', label: 'Em Progresso' },
        { value: 'completed', label: 'Concluído' },
        { value: 'archived', label: 'Arquivado' },
    ];

    const sortOptions = [
        { value: 'created_at', label: 'Data de Criação' },
        { value: 'due_date', label: 'Data de Vencimento' },
        { value: 'priority', label: 'Prioridade' },
        { value: 'title', label: 'Título' },
        { value: 'updated_at', label: 'Última Atualização' },
    ];

    return (
        <div className="bg-white rounded-lg border border-slate-200 p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-slate-600" />
                    <h3 className="font-semibold text-slate-800">Filtros</h3>
                </div>
                {hasActiveFilters && (
                    <button
                        onClick={clearFilters}
                        className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                        <X size={16} />
                        Limpar filtros
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Status Filter */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Status
                    </label>
                    <select
                        value={filters.status || ''}
                        onChange={(e) => setFilters({ status: e.target.value as Task['status'] || undefined })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Todos</option>
                        {statusOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Priority Filter */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Prioridade
                    </label>
                    <select
                        value={filters.priority || ''}
                        onChange={(e) => setFilters({ priority: e.target.value as Task['priority'] || undefined })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Todas</option>
                        {priorityOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Category Filter */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Categoria
                    </label>
                    <select
                        value={filters.category_id || ''}
                        onChange={(e) => setFilters({ category_id: e.target.value || undefined })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Todas</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Sort By */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Ordenar por
                    </label>
                    <div className="flex gap-2">
                        <select
                            value={filters.sort_by || 'created_at'}
                            onChange={(e) => setFilters({ sort_by: e.target.value as any })}
                            className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            {sortOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                        <select
                            value={filters.sort_order || 'desc'}
                            onChange={(e) => setFilters({ sort_order: e.target.value as 'asc' | 'desc' })}
                            className="px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="desc">↓</option>
                            <option value="asc">↑</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Date Range Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Data de Vencimento (De)
                    </label>
                    <input
                        type="date"
                        value={filters.due_date_from || ''}
                        onChange={(e) => setFilters({ due_date_from: e.target.value || undefined })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                        Data de Vencimento (Até)
                    </label>
                    <input
                        type="date"
                        value={filters.due_date_to || ''}
                        onChange={(e) => setFilters({ due_date_to: e.target.value || undefined })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>
        </div>
    );
};

