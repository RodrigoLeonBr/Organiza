import React from 'react';
import { useCategoryStore } from '../../store/categoryStore';

interface CategorySelectorProps {
    value?: string | null;
    onChange: (categoryId: string | null) => void;
    className?: string;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
    value,
    onChange,
    className = '',
}) => {
    const { categories, fetchCategories } = useCategoryStore();

    React.useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    return (
        <select
            value={value || ''}
            onChange={(e) => onChange(e.target.value || null)}
            className={className}
        >
            <option value="">Sem categoria</option>
            {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                    {cat.name}
                </option>
            ))}
        </select>
    );
};

