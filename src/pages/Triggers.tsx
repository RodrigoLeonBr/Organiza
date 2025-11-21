import React, { useEffect } from 'react';
import { useTriggerStore } from '../store/triggerStore';
import { Plus, Zap, Clock, MapPin, Bell, Power } from 'lucide-react';
import clsx from 'clsx';

export const Triggers: React.FC = () => {
    const { triggers, fetchTriggers, toggleTrigger, isLoading } = useTriggerStore();

    useEffect(() => {
        fetchTriggers();
    }, [fetchTriggers]);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Gatilhos & Automações</h1>
                    <p className="text-slate-500">Configure o ambiente para trabalhar a seu favor.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20">
                    <Plus size={18} />
                    <span>Novo Gatilho</span>
                </button>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {triggers.length === 0 ? (
                        <div className="col-span-full p-12 text-center border-2 border-dashed border-slate-200 rounded-xl">
                            <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-lg font-medium text-slate-800">Nenhum gatilho ativo</h3>
                            <p className="text-slate-500 mt-2">Crie regras para automatizar seus hábitos e tarefas.</p>
                        </div>
                    ) : (
                        triggers.map((trigger) => (
                            <div key={trigger.id} className={clsx(
                                "bg-white p-6 rounded-xl shadow-sm border transition-all duration-300",
                                trigger.is_active ? "border-amber-200 shadow-amber-100" : "border-slate-100 opacity-75 grayscale-[0.5]"
                            )}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className={clsx(
                                        "p-3 rounded-lg",
                                        trigger.type === 'time' ? "bg-blue-100 text-blue-600" :
                                            trigger.type === 'location' ? "bg-emerald-100 text-emerald-600" :
                                                "bg-purple-100 text-purple-600"
                                    )}>
                                        {trigger.type === 'time' ? <Clock size={24} /> :
                                            trigger.type === 'location' ? <MapPin size={24} /> :
                                                <Bell size={24} />}
                                    </div>
                                    <button
                                        onClick={() => toggleTrigger(trigger.id)}
                                        className={clsx(
                                            "p-2 rounded-full transition-colors",
                                            trigger.is_active ? "text-amber-500 hover:bg-amber-50" : "text-slate-300 hover:bg-slate-100"
                                        )}
                                    >
                                        <Power size={20} />
                                    </button>
                                </div>

                                <h3 className="text-lg font-bold text-slate-800 mb-2">{trigger.title}</h3>
                                <p className="text-slate-500 text-sm mb-4 min-h-[40px]">{trigger.description || 'Sem descrição.'}</p>

                                <div className="bg-slate-50 p-3 rounded-lg text-sm space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-slate-600">Se:</span>
                                        <span className="text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">{trigger.condition}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-slate-600">Então:</span>
                                        <span className="text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200">{trigger.action}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};
