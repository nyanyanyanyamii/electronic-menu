import React from 'react';

const RecipeModal = ({ dish, onClose }) => {
    if (!dish) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000,
            backdropFilter: 'blur(5px)',
            padding: '20px'
        }} onClick={onClose}>
            <div style={{
                background: 'white',
                borderRadius: '16px',
                width: '100%',
                maxWidth: '600px',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
            }} onClick={e => e.stopPropagation()}>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'rgba(0,0,0,0.1)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                        color: '#333',
                        zIndex: 10
                    }}
                >
                    ×
                </button>

                {/* Image Header */}
                <div style={{ position: 'relative', height: '250px' }}>
                    <img
                        src={dish.image}
                        alt={dish.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                        padding: '20px',
                        color: 'white'
                    }}>
                        <h2 style={{ margin: 0, fontSize: '1.8rem', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                            {dish.name}
                        </h2>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '8px', fontSize: '0.9rem', opacity: 0.9 }}>
                            <span style={{ background: 'var(--color-primary)', padding: '2px 8px', borderRadius: '4px' }}>
                                {dish.category}
                            </span>
                            {dish.taste && (
                                <span style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '4px' }}>
                                    {dish.taste}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div style={{ padding: '25px' }}>
                    {/* Ingredients */}
                    <div style={{ marginBottom: '25px' }}>
                        <h3 style={{ color: 'var(--color-primary)', borderBottom: '2px solid #eee', paddingBottom: '8px', marginBottom: '12px' }}>
                            🥘 食材准备
                        </h3>
                        <p style={{ lineHeight: '1.6', color: '#444', background: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
                            {Array.isArray(dish.ingredients) ? dish.ingredients.join(' · ') : dish.ingredients}
                        </p>
                    </div>

                    {/* Recipe Steps */}
                    <div>
                        <h3 style={{ color: 'var(--color-primary)', borderBottom: '2px solid #eee', paddingBottom: '8px', marginBottom: '12px' }}>
                            👨‍🍳 烹饪步骤
                        </h3>
                        {dish.recipe ? (
                            <div style={{ lineHeight: '1.8', color: '#333', whiteSpace: 'pre-wrap' }}>
                                {dish.recipe}
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '30px', color: '#999', fontStyle: 'italic' }}>
                                暂无详细食谱，请发挥你的创意！✨
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeModal;
