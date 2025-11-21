import React, { useEffect } from 'react';
import { useFocusStore } from '../store/focusStore';
import { Play, Pause, Square, Timer, Coffee, Brain } from 'lucide-react';
import clsx from 'clsx';

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const Focus: React.FC = () => {
    const {
        currentSession,
        timerState,
        timeLeft,
        startSession,
        pauseSession,
        resumeSession,
        stopSession,
        tick,
        history,
        fetchHistory
    } = useFocusStore();

    useEffect(() => {
        let interval: any;
        if (timerState === 'running') {
            interval = setInterval(tick, 1000);
        }
        return () => clearInterval(interval);
    }, [timerState, tick]);

    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-slate-800">Sessão de Foco</h1>
                <p className="text-slate-500">Entre no fluxo e maximize sua produtividade.</p>
            </div>

            {/* Timer Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-12 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
                    <div
                        className="h-full bg-blue-500 transition-all duration-1000"
                        style={{
                            width: currentSession
                                ? `${(timeLeft / (currentSession.planned_duration * 60)) * 100}%`
                                : '100%'
                        }}
                    ></div>
                </div>

                <div className="mb-8">
                    <div className="text-8xl font-mono font-bold text-slate-800 tracking-tighter">
                        {formatTime(timeLeft)}
                    </div>
                    <p className="text-slate-500 mt-2 font-medium">
                        {currentSession?.session_type === 'pomodoro' ? 'Foco Profundo' :
                            currentSession?.session_type === 'short_break' ? 'Pausa Curta' :
                                currentSession?.session_type === 'long_break' ? 'Pausa Longa' : 'Pronto para começar?'}
                    </p>
                </div>

                <div className="flex justify-center gap-4">
                    {timerState === 'idle' ? (
                        <>
                            <button
                                onClick={() => startSession('pomodoro', 25)}
                                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-600/20"
                            >
                                <Brain size={20} />
                                <span>Foco (25m)</span>
                            </button>
                            <button
                                onClick={() => startSession('short_break', 5)}
                                className="flex items-center gap-2 px-6 py-3 bg-emerald-100 text-emerald-700 rounded-xl hover:bg-emerald-200 transition-all"
                            >
                                <Coffee size={20} />
                                <span>Pausa (5m)</span>
                            </button>
                        </>
                    ) : (
                        <>
                            {timerState === 'running' ? (
                                <button
                                    onClick={pauseSession}
                                    className="flex items-center gap-2 px-8 py-3 bg-amber-100 text-amber-700 rounded-xl hover:bg-amber-200 transition-all"
                                >
                                    <Pause size={20} />
                                    <span>Pausar</span>
                                </button>
                            ) : (
                                <button
                                    onClick={resumeSession}
                                    className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                                >
                                    <Play size={20} />
                                    <span>Retomar</span>
                                </button>
                            )}
                            <button
                                onClick={stopSession}
                                className="flex items-center gap-2 px-8 py-3 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-all"
                            >
                                <Square size={20} />
                                <span>Parar</span>
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* History */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Timer size={20} className="text-slate-400" />
                    Histórico Recente
                </h2>
                <div className="space-y-3">
                    {history.length === 0 ? (
                        <p className="text-slate-400 text-center py-4">Nenhuma sessão registrada hoje.</p>
                    ) : (
                        history.map((session) => (
                            <div key={session.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className={clsx(
                                        "p-2 rounded-lg",
                                        session.session_type === 'pomodoro' ? "bg-blue-100 text-blue-600" : "bg-emerald-100 text-emerald-600"
                                    )}>
                                        {session.session_type === 'pomodoro' ? <Brain size={16} /> : <Coffee size={16} />}
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-700">
                                            {session.session_type === 'pomodoro' ? 'Sessão de Foco' : 'Pausa'}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            {new Date(session.start_time).toLocaleTimeString()} • {Math.floor(session.actual_duration / 60)} min
                                        </p>
                                    </div>
                                </div>
                                <span className={clsx(
                                    "text-xs font-medium px-2 py-1 rounded-full",
                                    session.completed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                )}>
                                    {session.completed ? 'Completo' : 'Interrompido'}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
