import React, { useEffect } from 'react';
import { useHabitStore } from '../store/habitStore';
import { Plus, Flame, Trophy, CalendarCheck } from 'lucide-react';
import clsx from 'clsx';

export const Habits: React.FC = () => {
    const { habits, fetchHabits, incrementStreak, isLoading } = useHabitStore();

    useEffect(() => {
        fetchHabits();
    }, [fetchHabits]);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Neuro Habits</h1>
                    <p className="text-slate-500">Construa consistência através de repetição inteligente.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20">
                    <Plus size={18} />
                    <span>Novo Hábito</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stats Cards */}
                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg shadow-orange-500/20">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <Flame size={24} />
                        </div>
                        <span className="font-medium opacity-90">Maior Sequência</span>
                    </div>
                    <div className="text-3xl font-bold">12 Dias</div>
                    <p className="text-sm opacity-75 mt-1">Mantenha o fogo aceso!</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2 text-slate-800">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <CalendarCheck size={24} />
                        </div>
                        <span className="font-medium text-slate-500">Taxa de Conclusão</span>
                    </div>
                    <div className="text-3xl font-bold text-slate-800">87%</div>
                    <p className="text-sm text-slate-400 mt-1">Esta semana</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2 text-slate-800">
                        <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
                            <Trophy size={24} />
                        </div>
                        <span className="font-medium text-slate-500">Total Concluído</span>
                    </div>
                    <div className="text-3xl font-bold text-slate-800">142</div>
                    <p className="text-sm text-slate-400 mt-1">Hábitos realizados</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-800">Seus Hábitos</h2>
                </div>

                {isLoading ? (
                    <div className="p-8 text-center text-slate-400">Carregando hábitos...</div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {habits.length === 0 ? (
                            <div className="p-8 text-center text-slate-400">Nenhum hábito cadastrado ainda.</div>
                        ) : (
                            habits.map((habit) => (
                                <div key={habit.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => incrementStreak(habit.id)}
                                            className={clsx(
                                                "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300",
                                                habit.current_streak > 0
                                                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 scale-105"
                                                    : "bg-slate-100 text-slate-300 hover:bg-emerald-100 hover:text-emerald-500"
                                            )}
                                        >
                                            <CalendarCheck size={24} />
                                        </button>
                                        <div>
                                            <h3 className="font-semibold text-slate-800">{habit.title}</h3>
                                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                                <span className="flex items-center gap-1 text-orange-500 font-medium">
                                                    <Flame size={14} />
                                                    {habit.current_streak} dias
                                                </span>
                                                <span>•</span>
                                                <span>{habit.frequency === 'daily' ? 'Diário' : 'Semanal'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {/* Week visualization placeholder */}
                                        {[...Array(7)].map((_, i) => (
                                            <div key={i} className={clsx(
                                                "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium",
                                                i < 5 ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"
                                            )}>
                                                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'][i]}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
