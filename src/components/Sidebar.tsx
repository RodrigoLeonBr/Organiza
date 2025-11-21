import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, CheckSquare, Target, Zap, Brain, Bell, BarChart3, TrendingUp, Users, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';
import { useAuthStore } from '../store/authStore';

const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/tasks', label: 'Tarefas', icon: CheckSquare },
    { path: '/habits', label: 'Hábitos', icon: Zap },
    { path: '/goals', label: 'Metas', icon: Target },
    { path: '/focus', label: 'Foco', icon: Brain },
    { path: '/expert-ia', label: 'Expert IA', icon: Brain },
    { path: '/triggers', label: 'Gatilhos', icon: Bell },
    { path: '/metrics', label: 'Métricas', icon: BarChart3 },
    { path: '/analytics', label: 'Analytics', icon: TrendingUp },
    { path: '/accountability', label: 'Accountability', icon: Users },
    { path: '/settings', label: 'Configurações', icon: Settings },
];

export const Sidebar: React.FC = () => {
    const navigate = useNavigate();
    const { logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 z-50">
            <div className="p-6 border-b border-slate-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    DISCIPLINA OS
                </h1>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    clsx(
                                        'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group',
                                        isActive
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                    )
                                }
                            >
                                <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                                <span className="font-medium">{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Sair</span>
                </button>
            </div>
        </aside>
    );
};
