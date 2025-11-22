import React, { useState } from 'react';
import DishForm from './DishForm';

const AdminDashboard = ({ dishes, onDishAdded, onDishUpdated, onDishDeleted }) => {
    const [editingDish, setEditingDish] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDishes = searchTerm.trim() === ''
        ? dishes
        : dishes.filter(dish => dish.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleFormSubmit = (dish) => {
        if (editingDish) {
            onDishUpdated(dish);
            setEditingDish(null);
        } else {
            onDishAdded(dish);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px', color: 'var(--color-primary)' }}>🔧 管理模式</h2>

            <div style={{ marginBottom: '40px' }}>
                <DishForm
                    onDishAdded={handleFormSubmit}
                    initialData={editingDish}
                    onCancel={() => setEditingDish(null)}
                />
            </div>

            <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px', marginBottom: '20px' }}>
                已发布菜谱 ({filteredDishes.length})
            </h3>

            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="🔍 搜索要管理的菜品..."
                    style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '8px',
                        border: '1px solid #ddd',
                        fontSize: '0.9rem'
                    }}
                />
            </div>

            <div style={{ display: 'grid', gap: '15px' }}>
                {filteredDishes.map(dish => (
                    <div key={dish.id} className="card" style={{ display: 'flex', alignItems: 'center', padding: '15px' }}>
                        <img
                            src={dish.image || 'https://via.placeholder.com/60?text=No+Img'}
                            alt={dish.name}
                            style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover', marginRight: '15px', background: '#eee' }}
                        />
                        <div style={{ flex: 1 }}>
                            <h4 style={{ margin: 0 }}>{dish.name}</h4>
                            <span style={{ fontSize: '0.8rem', color: '#666', background: '#eee', padding: '2px 6px', borderRadius: '4px' }}>
                                {dish.category}
                            </span>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                onClick={() => {
                                    setEditingDish(dish);
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="btn"
                                style={{
                                    background: '#4ecdc4',
                                    color: 'white',
                                    padding: '8px 15px',
                                    fontSize: '0.9rem'
                                }}
                            >
                                修改
                            </button>
                            <button
                                onClick={() => onDishDeleted(dish.id)}
                                className="btn"
                                style={{
                                    background: '#ff4757',
                                    color: 'white',
                                    padding: '8px 15px',
                                    fontSize: '0.9rem'
                                }}
                            >
                                删除
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;
