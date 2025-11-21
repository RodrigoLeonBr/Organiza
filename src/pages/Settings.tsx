import React, { useState, useRef } from 'react';
import { User, Bell, Shield, Palette, Globe, LogOut, Camera, Trash2, Upload } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Helper function to make authenticated requests
const fetchWithAuth = async (endpoint: string, options: RequestInit = {}) => {
    const { accessToken } = useAuthStore.getState();

    const headers: Record<string, string> = {};

    // Copy existing headers
    if (options.headers) {
        if (options.headers instanceof Headers) {
            options.headers.forEach((value, key) => {
                headers[key] = value;
            });
        } else if (Array.isArray(options.headers)) {
            options.headers.forEach(([key, value]) => {
                headers[key] = value;
            });
        } else {
            Object.assign(headers, options.headers);
        }
    }

    // Don't add Content-Type for FormData
    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }

    if (accessToken) {
        headers['Authorization'] = `Bearer ${accessToken}`;
    }

    return fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });
};

export const Settings: React.FC = () => {
    const { user, updateUser } = useAuthStore();
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file size
            if (file.size > 5 * 1024 * 1024) {
                setError('O arquivo deve ter menos de 5MB');
                return;
            }

            // Validate file type
            if (!file.type.match(/^image\/(jpeg|jpg|png|gif|webp)$/)) {
                setError('Apenas arquivos de imagem são permitidos');
                return;
            }

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            setError('');
        }
    };

    const handleAvatarUpload = async () => {
        const file = fileInputRef.current?.files?.[0];
        if (!file) return;

        setUploading(true);
        setError('');
        setSuccess('');

        try {
            const formData = new FormData();
            formData.append('avatar', file);

            const response = await fetchWithAuth('/profile/avatar', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Falha no upload');
            }

            const data = await response.json();

            // Update user in auth store
            updateUser({ avatar_url: data.avatar_url });

            setAvatarPreview(null);
            if (fileInputRef.current) fileInputRef.current.value = '';

            setSuccess('Avatar atualizado com sucesso!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Falha ao fazer upload do avatar');
        } finally {
            setUploading(false);
        }
    };

    const handleAvatarDelete = async () => {
        if (!confirm('Tem certeza que deseja excluir seu avatar?')) return;

        setUploading(true);
        setError('');
        setSuccess('');

        try {
            const response = await fetchWithAuth('/profile/avatar', {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Falha ao excluir');
            }

            // Update user in auth store
            updateUser({ avatar_url: null });

            setSuccess('Avatar excluído com sucesso!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Falha ao excluir avatar');
        } finally {
            setUploading(false);
        }
    };

    const getAvatarUrl = () => {
        if (avatarPreview) return avatarPreview;
        if (user?.avatar_url) return `http://localhost:3000${user.avatar_url}`;
        return null;
    };

    const getInitials = () => {
        if (!user?.full_name) return 'U';
        return user.full_name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Configurações</h1>
                    <p className="text-slate-500">Gerencie suas preferências e conta.</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="flex flex-col md:flex-row">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-4 space-y-1">
                        <button className="w-full flex items-center gap-3 px-4 py-3 bg-white text-indigo-600 font-medium rounded-lg shadow-sm border border-slate-200">
                            <User size={18} />
                            <span>Perfil</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-white hover:text-slate-900 rounded-lg transition-colors">
                            <Bell size={18} />
                            <span>Notificações</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-white hover:text-slate-900 rounded-lg transition-colors">
                            <Shield size={18} />
                            <span>Segurança</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-white hover:text-slate-900 rounded-lg transition-colors">
                            <Palette size={18} />
                            <span>Aparência</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-white hover:text-slate-900 rounded-lg transition-colors">
                            <Globe size={18} />
                            <span>Idioma</span>
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-8 space-y-8">
                        {/* Error/Success Messages */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                                {success}
                            </div>
                        )}

                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">Perfil do Usuário</h2>

                            {/* Avatar Upload Section */}
                            <div className="flex items-start gap-6">
                                <div className="relative">
                                    {getAvatarUrl() ? (
                                        <img
                                            src={getAvatarUrl()!}
                                            alt="Avatar"
                                            className="w-24 h-24 rounded-full object-cover border-2 border-slate-200"
                                        />
                                    ) : (
                                        <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                            {getInitials()}
                                        </div>
                                    )}
                                    {user?.avatar_url && !avatarPreview && (
                                        <button
                                            onClick={handleAvatarDelete}
                                            disabled={uploading}
                                            className="absolute -bottom-1 -right-1 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors disabled:opacity-50"
                                            title="Excluir avatar"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    )}
                                </div>
                                <div className="space-y-3 flex-1">
                                    <div className="flex gap-2">
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                                            onChange={handleAvatarChange}
                                            className="hidden"
                                            id="avatar-upload"
                                        />
                                        <label
                                            htmlFor="avatar-upload"
                                            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium cursor-pointer"
                                        >
                                            <Camera size={16} />
                                            Escolher Foto
                                        </label>
                                        {avatarPreview && (
                                            <>
                                                <button
                                                    onClick={handleAvatarUpload}
                                                    disabled={uploading}
                                                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium disabled:opacity-50"
                                                >
                                                    <Upload size={16} />
                                                    {uploading ? 'Enviando...' : 'Fazer Upload'}
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setAvatarPreview(null);
                                                        if (fileInputRef.current) fileInputRef.current.value = '';
                                                    }}
                                                    disabled={uploading}
                                                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
                                                >
                                                    Cancelar
                                                </button>
                                            </>
                                        )}
                                    </div>
                                    <p className="text-xs text-slate-400">JPG, PNG, GIF ou WEBP. Máximo 5MB.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Nome Completo</label>
                                    <input
                                        type="text"
                                        defaultValue={user?.full_name || ''}
                                        className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Email</label>
                                    <input
                                        type="email"
                                        defaultValue={user?.email || ''}
                                        className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Cargo / Função</label>
                                    <input
                                        type="text"
                                        defaultValue="Product Designer"
                                        className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Bio</label>
                                    <input
                                        type="text"
                                        defaultValue="Focado em produtividade e design system."
                                        className="w-full p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                                <button className="px-6 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors font-medium">
                                    Cancelar
                                </button>
                                <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-lg shadow-indigo-600/20">
                                    Salvar Alterações
                                </button>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                            <button className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors">
                                <LogOut size={18} />
                                <span>Sair da Conta</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
