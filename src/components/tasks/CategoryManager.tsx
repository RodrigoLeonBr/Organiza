import React, { useState } from 'react';
import { X, Edit2, Trash2, Save } from 'lucide-react';
import { useCategoryStore } from '../../store/categoryStore';
import type { TaskCategory } from '../../types';

interface CategoryManagerProps {
    onClose: () => void;
}

export const CategoryManager: React.FC<CategoryManagerProps> = ({ onClose }) => {
    const { categories, addCategory, updateCategory, deleteCategory, fetchCategories } = useCategoryStore();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name: '', color: '#3B82F6', icon: '' });

    React.useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const handleSave = async () => {
        if (!formData.name.trim()) return;

        if (editingId) {
            await updateCategory(editingId, formData);
            setEditingId(null);
        } else {
            await addCategory(formData);
        }
        setFormData({ name: '', color: '#3B82F6', icon: '' });
    };

    const handleEdit = (category: TaskCategory) => {
        setEditingId(category.id);
        setFormData({
            name: category.name,
            color: category.color,
            icon: category.icon || '',
        });
    };

    const handleDelete = async (id: string) => {
        if (confirm('Tem certeza que deseja deletar esta categoria? As tarefas associadas serão movidas para "Sem categoria".')) {
            await deleteCategory(id);
        }
    };

    const colorOptions = [
        '#3B82F6', // blue
        '#10B981', // green
        '#F59E0B', // yellow
        '#EF4444', // red
        '#8B5CF6', // purple
        '#EC4899', // pink
        '#06B6D4', // cyan
        '#F97316', // orange
    ];

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-800">Gerenciar Categorias</h2>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6">
                    {/* Add/Edit Form */}
                    <div className="mb-6 p-4 bg-slate-50 rounded-lg">
                        <h3 className="font-semibold text-slate-800 mb-4">
                            {editingId ? 'Editar Categoria' : 'Nova Categoria'}
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Nome *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Nome da categoria"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Cor
                                </label>
                                <div className="flex gap-2 flex-wrap">
                                    {colorOptions.map((color) => (
                                        <button
                                            key={color}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, color })}
                                            className={`w-10 h-10 rounded-lg border-2 transition-all ${
                                                formData.color === color
                                                    ? 'border-slate-800 scale-110'
                                                    : 'border-slate-300 hover:border-slate-400'
                                            }`}
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                                <input
                                    type="color"
                                    value={formData.color}
                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                    className="mt-2 w-full h-10 rounded-lg border border-slate-300 cursor-pointer"
                                />
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={handleSave}
                                    disabled={!formData.name.trim()}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    <Save size={18} />
                                    {editingId ? 'Atualizar' : 'Criar'}
                                </button>
                                {editingId && (
                                    <button
                                        onClick={() => {
                                            setEditingId(null);
                                            setFormData({ name: '', color: '#3B82F6', icon: '' });
                                        }}
                                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Categories List */}
                    <div>
                        <h3 className="font-semibold text-slate-800 mb-4">Categorias Existentes</h3>
                        {categories.length === 0 ? (
                            <p className="text-slate-500 text-center py-8">
                                Nenhuma categoria criada ainda
                            </p>
                        ) : (
                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-4 h-4 rounded-full"
                                                style={{ backgroundColor: category.color }}
                                            />
                                            <span className="font-medium text-slate-800">
                                                {category.name}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleEdit(category)}
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(category.id)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

