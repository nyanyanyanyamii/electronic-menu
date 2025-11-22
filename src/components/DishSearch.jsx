import React, { useState } from 'react';
import '../styles/main.css';

const DishSearch = ({ dishes, onDishClick }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredDishes = searchTerm.trim() === ''
        ? []
        : dishes.filter(dish => dish.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', marginBottom: '40px' }}>
                <h2>🔍 查找菜品</h2>
                <p style={{ marginBottom: '20px', color: '#666' }}>输入菜名，快速找到你想吃的</p>

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="例如：红烧肉"
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: 'var(--radius-md)',
                        border: '2px solid #ddd',
                        fontSize: '1rem',
                        textAlign: 'center'
                    }}
                />
            </div>

            {searchTerm && (
                <div>
                    <h3 style={{ marginBottom: '20px' }}>
                        找到 {filteredDishes.length} 道菜:
                    </h3>

                    {filteredDishes.length > 0 ? (
                        <div className="grid-menu">
                            {filteredDishes.map(dish => (
                                <div key={dish.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '0' }}>
                                    <div
                                        style={{ position: 'relative', paddingTop: '75%', overflow: 'hidden', borderRadius: '16px 16px 0 0', cursor: 'pointer' }}
                                        onClick={() => onDishClick && onDishClick(dish)}
                                    >
                                        <img
                                            src={dish.image}
                                            alt={dish.name}
                                            style={{
                                                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                                objectFit: 'cover', transition: 'transform 0.3s'
                                            }}
                                        />
                                        <span style={{
                                            position: 'absolute', bottom: '10px', right: '10px',
                                            background: 'rgba(255,255,255,0.9)', padding: '4px 10px',
                                            borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold',
                                            color: 'var(--color-primary)', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                        }}>
                                            {dish.category}
                                        </span>
                                    </div>

                                    <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        <h3 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: 'var(--color-dark)' }}>{dish.name}</h3>

                                        <div style={{ marginBottom: '12px', flex: 1 }}>
                                            <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: '1.4' }}>
                                                {Array.isArray(dish.ingredients) ? dish.ingredients.join(' · ') : dish.ingredients}
                                            </p>
                                        </div>

                                        <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '8px', marginTop: 'auto' }}>
                                            <p style={{ fontSize: '0.8rem', color: '#999', fontStyle: 'italic' }}>
                                                {dish.taste || '暂无口味描述'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: 'var(--radius-md)' }}>
                            <p>没有找到匹配的菜谱</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DishSearch;
