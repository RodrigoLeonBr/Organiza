import React from 'react';
import {
    Activity,
    CheckCircle2,
    Clock,
    TrendingUp,
    MoreHorizontal,
    Play
} from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
                <Icon className={color.replace('bg-', 'text-')} size={24} />
            </div>
            <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={20} />
            </button>
        </div>
        <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
        <div className="flex items-end gap-3">
            <span className="text-2xl font-bold text-slate-800">{value}</span>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${change >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {change >= 0 ? '+' : ''}{change}%
            </span>
        </div>
    </div>
);

export const Dashboard: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
                    <p className="text-slate-500">Bem-vindo de volta, vamos focar no que importa.</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-lg shadow-blue-600/20">
                    <Play size={18} />
                    Iniciar Sessão de Foco
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Disciplina Score"
                    value="850"
                    change={12}
                    icon={Activity}
                    color="bg-purple-500"
                />
                <StatCard
                    title="Tarefas Concluídas"
                    value="24"
                    change={8}
                    icon={CheckCircle2}
                    color="bg-green-500"
                />
                <StatCard
                    title="Horas de Foco"
                    value="32h"
                    change={-5}
                    icon={Clock}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Consistência"
                    value="92%"
                    change={2}
                    icon={TrendingUp}
                    color="bg-orange-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-bold text-slate-800">Atividade Semanal</h2>
                        <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-sm text-slate-600 focus:outline-none">
                            <option>Esta Semana</option>
                            <option>Mês Passado</option>
                        </select>
                    </div>
                    <div className="h-64 flex items-center justify-center bg-slate-50 rounded-lg border border-dashed border-slate-200 text-slate-400">
                        Gráfico de Atividade (Chart.js Placeholder)
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h2 className="text-lg font-bold text-slate-800 mb-6">Próximas Tarefas</h2>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group">
                                <div className="mt-1 w-5 h-5 rounded-full border-2 border-slate-300 group-hover:border-blue-500 transition-colors"></div>
                                <div>
                                    <h4 className="font-medium text-slate-700 group-hover:text-blue-600 transition-colors">Revisar PRD do Projeto</h4>
                                    <p className="text-xs text-slate-400 mt-1">Hoje, 14:00 • Alta Prioridade</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
                        Ver todas as tarefas
                    </button>
                </div>
            </div>
        </div>
    );
};
