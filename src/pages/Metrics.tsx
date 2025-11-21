import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { Activity, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

export const Metrics: React.FC = () => {
    // Mock data - in a real app this would come from the backend/stores
    const weeklyActivityData = {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        datasets: [
            {
                label: 'Tarefas Concluídas',
                data: [12, 19, 15, 17, 14, 8, 10],
                borderColor: 'rgb(99, 102, 241)',
                backgroundColor: 'rgba(99, 102, 241, 0.5)',
                tension: 0.4,
            },
            {
                label: 'Foco (horas)',
                data: [4, 6, 5, 8, 5, 2, 3],
                borderColor: 'rgb(16, 185, 129)',
                backgroundColor: 'rgba(16, 185, 129, 0.5)',
                tension: 0.4,
                yAxisID: 'y1',
            },
        ],
    };

    const categoryDistributionData = {
        labels: ['Trabalho', 'Estudo', 'Saúde', 'Projetos', 'Lazer'],
        datasets: [
            {
                data: [35, 25, 20, 15, 5],
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(236, 72, 153, 0.8)',
                    'rgba(107, 114, 128, 0.8)',
                ],
                borderWidth: 0,
            },
        ],
    };

    const options = {
        responsive: true,
        interaction: {
            mode: 'index' as const,
            intersect: false,
        },
        scales: {
            y: {
                type: 'linear' as const,
                display: true,
                position: 'left' as const,
            },
            y1: {
                type: 'linear' as const,
                display: true,
                position: 'right' as const,
                grid: {
                    drawOnChartArea: false,
                },
            },
        },
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Métricas de Performance</h1>
                    <p className="text-slate-500">Acompanhe sua evolução através de dados detalhados.</p>
                </div>
                <div className="flex gap-2">
                    <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        <option>Últimos 7 dias</option>
                        <option>Últimos 30 dias</option>
                        <option>Este Ano</option>
                    </select>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2 text-indigo-600">
                        <div className="p-2 bg-indigo-50 rounded-lg">
                            <CheckCircle2 size={20} />
                        </div>
                        <span className="font-medium text-slate-600">Conclusão</span>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">85%</div>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUp size={12} /> +5.2% vs semana anterior
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2 text-emerald-600">
                        <div className="p-2 bg-emerald-50 rounded-lg">
                            <Clock size={20} />
                        </div>
                        <span className="font-medium text-slate-600">Horas de Foco</span>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">32.5h</div>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUp size={12} /> +12% vs semana anterior
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2 text-amber-600">
                        <div className="p-2 bg-amber-50 rounded-lg">
                            <Activity size={20} />
                        </div>
                        <span className="font-medium text-slate-600">Consistência</span>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">92%</div>
                    <p className="text-xs text-slate-400 mt-1">Média diária de hábitos</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2 text-purple-600">
                        <div className="p-2 bg-purple-50 rounded-lg">
                            <TrendingUp size={20} />
                        </div>
                        <span className="font-medium text-slate-600">Produtividade</span>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">8.4/10</div>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                        <TrendingUp size={12} /> Recorde pessoal!
                    </p>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Activity Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Atividade Semanal</h3>
                    <div className="h-[300px]">
                        <Line options={options} data={weeklyActivityData} />
                    </div>
                </div>

                {/* Distribution Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Distribuição por Categoria</h3>
                    <div className="h-[300px] flex items-center justify-center">
                        <Doughnut
                            data={categoryDistributionData}
                            options={{
                                plugins: {
                                    legend: {
                                        position: 'bottom' as const,
                                    }
                                }
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
