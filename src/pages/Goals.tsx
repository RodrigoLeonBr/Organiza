import React, { useEffect } from 'react';
import { useGoalStore } from '../store/goalStore';
import { Plus, Target, Calendar, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

export const Goals: React.FC = () => {
    const { goals, fetchGoals, isLoading } = useGoalStore();

    useEffect(() => {
        fetchGoals();
    }, [fetchGoals]);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Metas & Objetivos</h1>
                    <p className="text-slate-500">Transforme visões em realidade mensurável.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20">
                    <Plus size={18} />
                    <span>Nova Meta</span>
                </button>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {goals.length === 0 ? (
                        <div className="col-span-2 p-12 text-center border-2 border-dashed border-slate-200 rounded-xl">
                            <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Target size={32} />
                            </div>
                            <h3 className="text-lg font-medium text-slate-800">Nenhuma meta definida</h3>
                            <p className="text-slate-500 mt-2">Comece definindo seu primeiro grande objetivo.</p>
                        </div>
                    ) : (
                        goals.map((goal) => (
                            <div key={goal.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                        <Target size={24} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={clsx(
                                            "text-xs font-semibold px-2 py-1 rounded-full",
                                            goal.status === 'active' ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"
                                        )}>
                                            {goal.status === 'active' ? 'EM ANDAMENTO' : 'CONCLUÍDO'}
                                        </span>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold text-slate-800 mb-2">{goal.title}</h3>
                                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{goal.description || 'Sem descrição definida.'}</p>

                                <div className="space-y-2 mb-6">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className="text-slate-600">{goal.progress_percentage.toFixed(0)}% Concluído</span>
                                        <span className="text-indigo-600">{goal.current_value} / {goal.target_value} {goal.unit}</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                                            style={{ width: `${goal.progress_percentage}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <Calendar size={14} />
                                        <span>{goal.target_date ? new Date(goal.target_date).toLocaleDateString() : 'Sem prazo'}</span>
                                    </div>
                                    <button className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700">
                                        Detalhes <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};
