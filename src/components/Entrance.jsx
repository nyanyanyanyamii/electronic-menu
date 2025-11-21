import React, { useEffect, useState } from 'react';
import '../styles/main.css';

const Entrance = ({ onEnter }) => {
    const [visible, setVisible] = useState(true);
    const [fading, setFading] = useState(false);

    const handleEnter = () => {
        setFading(true);
        setTimeout(() => {
            setVisible(false);
            onEnter();
        }, 500); // Match transition time
    };

    if (!visible) return null;

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--color-primary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 9999,
                opacity: fading ? 0 : 1,
                transition: 'opacity 0.5s ease-out',
                color: 'white'
            }}
        >
            <div style={{ animation: 'bounceIn 1s ease-out' }}>
                <h1 style={{ color: 'white', fontSize: '3.5rem', marginBottom: '1rem', textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}>
                    🍽️ 电子点菜单
                </h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
                    今天吃点什么好呢？
                </p>
            </div>

            <button
                className="btn"
                onClick={handleEnter}
                style={{
                    backgroundColor: 'white',
                    color: 'var(--color-primary)',
                    fontSize: '1.5rem',
                    padding: '12px 48px',
                    borderRadius: '50px',
                    boxShadow: '0 6px 0 rgba(0,0,0,0.1)',
                    animation: 'float 3s ease-in-out infinite'
                }}
            >
                开始点菜
            </button>
        </div>
    );
};

export default Entrance;
