import React from 'react';
import { Users, UserPlus, MessageSquare, TrendingUp, ShieldCheck } from 'lucide-react';

export const Accountability: React.FC = () => {
    const partners = [
        { id: 1, name: 'Sarah Connor', role: 'Parceiro de Foco', status: 'online', avatar: 'SC' },
        { id: 2, name: 'John Wick', role: 'Mentor', status: 'offline', avatar: 'JW' },
    ];

    const feed = [
        { id: 1, user: 'Sarah Connor', action: 'completou uma sessão de foco de 50min', time: '2 min atrás', type: 'focus' },
        { id: 2, user: 'Você', action: 'atingiu a meta semanal de leitura', time: '1 hora atrás', type: 'goal' },
        { id: 3, user: 'John Wick', action: 'finalizou o projeto "Continental"', time: '3 horas atrás', type: 'project' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Accountability</h1>
                    <p className="text-slate-500">Compromisso social para garantir resultados.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20">
                    <UserPlus size={18} />
                    <span>Convidar Parceiro</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Partners List */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Users size={20} className="text-indigo-600" />
                            Seus Parceiros
                        </h3>
                        <div className="space-y-4">
                            {partners.map((partner) => (
                                <div key={partner.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">
                                            {partner.avatar}
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-800 text-sm">{partner.name}</h4>
                                            <p className="text-xs text-slate-500">{partner.role}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full ${partner.status === 'online' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                                        <button className="p-2 text-slate-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all">
                                            <MessageSquare size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-4 py-2 text-sm text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors">
                            Ver todos
                        </button>
                    </div>

                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl text-white shadow-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <ShieldCheck size={24} className="text-emerald-400" />
                            <h3 className="font-bold">Compromisso Público</h3>
                        </div>
                        <p className="text-sm text-slate-300 mb-4">
                            Você tem 2 metas públicas pendentes para esta semana. Se não cumprir, R$ 50,00 serão doados para caridade.
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm">
                                <input type="checkbox" className="rounded border-slate-500 bg-slate-700 text-emerald-500 focus:ring-emerald-500" />
                                <span className="line-through opacity-50">Correr 5km</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <input type="checkbox" className="rounded border-slate-500 bg-slate-700 text-emerald-500 focus:ring-emerald-500" />
                                <span>Ler 50 páginas</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <TrendingUp size={20} className="text-indigo-600" />
                        Feed de Atividades
                    </h3>
                    <div className="space-y-8">
                        {feed.map((item) => (
                            <div key={item.id} className="flex gap-4 relative">
                                {/* Connector Line */}
                                <div className="absolute left-[19px] top-10 bottom-[-32px] w-0.5 bg-slate-100 last:hidden"></div>

                                <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 border-4 border-white shadow-sm z-10">
                                    {item.type === 'focus' ? <Users size={18} /> :
                                        item.type === 'goal' ? <TrendingUp size={18} /> :
                                            <MessageSquare size={18} />}
                                </div>

                                <div className="flex-1 bg-slate-50 p-4 rounded-xl rounded-tl-none">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="font-bold text-slate-800 text-sm">{item.user}</span>
                                        <span className="text-xs text-slate-400">{item.time}</span>
                                    </div>
                                    <p className="text-slate-600 text-sm">{item.action}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
