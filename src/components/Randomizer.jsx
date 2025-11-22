import React, { useState, useRef, useEffect } from 'react';
import '../styles/main.css';

const Randomizer = ({ dishes, onDishClick }) => {
    const [rolling, setRolling] = useState(false);
    const [currentDish, setCurrentDish] = useState(null);
    const [finalDish, setFinalDish] = useState(null);
    const dishesSnapshotRef = useRef([]);
    const intervalRef = useRef(null);
    const timeoutRef = useRef(null);

    // Cleanup on unmount to prevent memory leaks
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const startRoll = () => {
        if (dishes.length === 0) return;

        // Capture current dishes snapshot
        dishesSnapshotRef.current = [...dishes];
        const snapshot = dishesSnapshotRef.current;

        setFinalDish(null);
        setRolling(true);

        // Start rolling animation
        intervalRef.current = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * snapshot.length);
            setCurrentDish(snapshot[randomIndex]);
        }, 100);

        // Stop after 2 seconds
        timeoutRef.current = setTimeout(() => {
            // CRITICAL: Clear interval FIRST to stop any pending updates
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }

            setRolling(false);

            // Select final dish
            const randomIndex = Math.floor(Math.random() * snapshot.length);
            const selectedDish = snapshot[randomIndex];

            // Set both states to the same dish
            setFinalDish(selectedDish);
            setCurrentDish(selectedDish);
        }, 2000);
    };

    if (dishes.length === 0) return <div>没有菜谱可选哦，请先添加菜谱。</div>;

    return (
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <h2 style={{ marginBottom: '30px' }}>🎰 今天吃什么？</h2>

            <div className="card" style={{
                maxWidth: '400px',
                margin: '0 auto 30px',
                minHeight: '300px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                border: '4px solid var(--color-accent)',
                transform: rolling ? 'scale(1.02)' : 'scale(1)',
                transition: 'transform 0.1s',
                cursor: (!rolling && currentDish) ? 'pointer' : 'default'
            }} onClick={() => !rolling && currentDish && onDishClick && onDishClick(currentDish)}>
                {currentDish ? (
                    <>
                        <div style={{ width: '200px', height: '200px', borderRadius: '50%', overflow: 'hidden', marginBottom: '20px', border: '4px solid white', boxShadow: 'var(--shadow-md)' }}>
                            <img src={currentDish.image} alt={currentDish.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <h3 style={{ fontSize: '1.8rem', color: 'var(--color-primary)', margin: '0 0 10px 0' }}>{currentDish.name}</h3>

                        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <span style={{ background: '#eee', padding: '2px 8px', borderRadius: '4px', fontSize: '0.85rem', color: '#666' }}>
                                {currentDish.category}
                            </span>
                            {currentDish.taste && (
                                <span style={{ background: '#fff3cd', padding: '2px 8px', borderRadius: '4px', fontSize: '0.85rem', color: '#856404' }}>
                                    {currentDish.taste}
                                </span>
                            )}
                        </div>

                        <p style={{ color: '#666', fontSize: '0.9rem', maxWidth: '80%' }}>
                            {Array.isArray(currentDish.ingredients) ? currentDish.ingredients.join(' · ') : currentDish.ingredients}
                        </p>
                    </>
                ) : (
                    <div style={{ opacity: 0.5 }}>
                        <span style={{ fontSize: '4rem' }}>❓</span>
                        <p>点击开始随机选菜</p>
                    </div>
                )}
            </div>

            <button
                className="btn btn-primary"
                onClick={startRoll}
                disabled={rolling}
                style={{ fontSize: '1.5rem', padding: '15px 50px' }}
            >
                {rolling ? '正在抽取...' : '开始随机'}
            </button>

            {finalDish && !rolling && (
                <div style={{ marginTop: '30px', animation: 'bounceIn 0.5s' }}>
                    <p style={{ fontSize: '1.2rem' }}>就决定是 <strong>{finalDish.name}</strong> 了！</p>
                </div>
            )}
        </div>
    );
};

export default Randomizer;
