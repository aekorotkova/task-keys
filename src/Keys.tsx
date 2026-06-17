import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState<IItem[]>(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    const sortedItems = [...items].sort((a, b) => {
        return props.sorting === 'ASC' ? a.id - b.id : b.id - a.id;
    });

    const handleEdit = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const handleSave = () => {
        if (editingId !== null) {
            setItems(
                items.map((item) =>
                    item.id === editingId ? { ...item, name: editValue } : item,
                ),
            );
            setEditingId(null);
            setEditValue('');
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditValue('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSave();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            handleCancel();
        }
    };
    return (
        <div>
            {sortedItems.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={handleSave}
                            onKeyDown={handleKeyDown}
                            autoFocus
                        />
                    ) : (
                        <span onClick={() => handleEdit(item)}>
                            {item.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
