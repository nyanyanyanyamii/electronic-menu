import React, { useState } from 'react';
import '../styles/main.css';

const IngredientMatcher = ({ dishes }) => {
    const [input, setInput] = useState('');
    const [matches, setMatches] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSearch = () => {
        if (!input.trim()) return;

        const searchTerms = input.split(/[,，\s]+/).filter(t => t.trim());

        const results = dishes.filter(dish => {
            // Check if any of the search terms are in the dish's ingredients
            // Or if the dish name contains the term
            return searchTerms.some(term =>
                (Array.isArray(dish.ingredients) && dish.ingredients.some(ing => ing.includes(term))) ||
                dish.name.includes(term)
            );
        });

        setMatches(results);
        setHasSearched(true);
    };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', marginBottom: '40px' }}>
                <h2>🥦 冰箱搜菜</h2>
                <p style={{ marginBottom: '20px', color: '#666' }}>输入你现在的食材，看看能做什么（用逗号或空格分隔）</p>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="例如：鸡蛋, 番茄, 土豆"
                        style={{
                            flex: 1,
                            padding: '12px',
                            borderRadius: 'var(--radius-md)',
                            border: '2px solid #ddd',
                            fontSize: '1rem'
                        }}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <button className="btn btn-secondary" onClick={handleSearch}>搜索</button>
                </div>
            </div>

            {hasSearched && (
                <div>
                    <h3 style={{ marginBottom: '20px' }}>
                        找到 {matches.length} 道菜:
                    </h3>

                    {matches.length > 0 ? (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                            {matches.map(dish => (
                                <div key={dish.id} className="card">
                                    <div style={{ height: '150px', overflow: 'hidden', borderRadius: '8px 8px 0 0', margin: '-16px -16px 16px -16px' }}>
                                        <img src={dish.image} alt={dish.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <h4>{dish.name}</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                                        需要: {dish.ingredients.join(', ')}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: 'var(--radius-md)' }}>
                            <p>没有找到匹配的菜谱，试着减少一些条件？</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default IngredientMatcher;
