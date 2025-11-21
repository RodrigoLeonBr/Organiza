import React from 'react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { Brain, Zap, Target, Award } from 'lucide-react';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

export const Analytics: React.FC = () => {
    const radarData = {
        labels: ['Saúde', 'Carreira', 'Finanças', 'Relacionamentos', 'Espiritualidade', 'Intelecto'],
        datasets: [
            {
                label: 'Atual',
                data: [8, 9, 7, 6, 8, 9],
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: 'rgba(99, 102, 241, 1)',
                borderWidth: 2,
            },
            {
                label: 'Meta',
                data: [9, 10, 9, 8, 9, 10],
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                borderColor: 'rgba(16, 185, 129, 1)',
                borderWidth: 2,
                borderDash: [5, 5],
            },
        ],
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Analytics Avançado</h1>
                    <p className="text-slate-500">Insights profundos e análise preditiva do seu desempenho.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Radar Chart - Wheel of Life */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Equilíbrio de Vida</h3>
                    <p className="text-sm text-slate-500 mb-6">Comparativo entre estado atual e metas.</p>
                    <div className="aspect-square">
                        <Radar data={radarData} options={{ scales: { r: { min: 0, max: 10 } } }} />
                    </div>
                </div>

                {/* Predictive Insights */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/20 rounded-lg">
                                <Brain size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold mb-2">Insight da IA</h3>
                                <p className="opacity-90 leading-relaxed">
                                    Com base no seu padrão de sono e sessões de foco recentes, sua produtividade atinge o pico entre 09:00 e 11:30.
                                    Recomendamos agendar suas tarefas de "Alta Prioridade" para este intervalo.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
                                    <Zap size={20} />
                                </div>
                                <h3 className="font-bold text-slate-800">Previsão de Burnout</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600">Nível de Risco</span>
                                    <span className="text-green-600 font-medium">Baixo (12%)</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 w-[12%] rounded-full"></div>
                                </div>
                                <p className="text-xs text-slate-400">
                                    Sua carga de trabalho está equilibrada. Continue mantendo pausas regulares.
                                </p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                    <Target size={20} />
                                </div>
                                <h3 className="font-bold text-slate-800">Probabilidade de Metas</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600">Atingimento Trimestral</span>
                                    <span className="text-blue-600 font-medium">Alta (88%)</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[88%] rounded-full"></div>
                                </div>
                                <p className="text-xs text-slate-400">
                                    Você está no caminho certo para atingir 3 das 4 metas principais.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Gamification Stats */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Award size={20} className="text-yellow-500" />
                            Conquistas Recentes
                        </h3>
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {[
                                { title: 'Early Bird', desc: 'Completou 5 tarefas antes das 9h', icon: '🌅' },
                                { title: 'Deep Worker', desc: '4h de foco profundo em um dia', icon: '🧠' },
                                { title: 'Streak Master', desc: '30 dias de hábitos seguidos', icon: '🔥' },
                            ].map((badge, i) => (
                                <div key={i} className="min-w-[200px] p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col items-center text-center">
                                    <span className="text-3xl mb-2">{badge.icon}</span>
                                    <h4 className="font-bold text-slate-800 text-sm">{badge.title}</h4>
                                    <p className="text-xs text-slate-500 mt-1">{badge.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
