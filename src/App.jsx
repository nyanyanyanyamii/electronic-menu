import React, { useState, useEffect } from 'react';
import Entrance from './components/Entrance';
import Randomizer from './components/Randomizer';
import IngredientMatcher from './components/IngredientMatcher';
import DishSearch from './components/DishSearch';
import RecipeModal from './components/RecipeModal';
import AdminDashboard from './components/Admin/AdminDashboard';
import { supabaseService } from './services/supabaseService';
import { mockDishes } from './data/mockDishes';
import { CATEGORIES } from './constants/categories';
import './styles/main.css';

const MenuGrid = ({ dishes, onDishClick }) => (
    <div className="grid-menu">
        {dishes.map(dish => (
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
);

function App() {
    const [entered, setEntered] = useState(false);
    const [dishes, setDishes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [view, setView] = useState('menu');
    const [isAdmin, setIsAdmin] = useState(false);
    const [showAdminLogin, setShowAdminLogin] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');

    const [selectedCategory, setSelectedCategory] = useState('全部');
    const [selectedRecipeDish, setSelectedRecipeDish] = useState(null);

    const isConfigured = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;

    useEffect(() => {
        if (entered && isConfigured) {
            loadDishes();
        }
    }, [entered, isConfigured]);

    const loadDishes = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await supabaseService.fetchDishes();
            setDishes(data || []);
        } catch (err) {
            console.error(err);
            setError('加载失败，请稍后再试');
        } finally {
            setLoading(false);
        }
    };

    const handleDishAdded = (newDish) => {
        setDishes(prev => [newDish, ...prev]);
    };

    const handleDishUpdated = (updatedDish) => {
        setDishes(prev => prev.map(dish => dish.id === updatedDish.id ? updatedDish : dish));
    };

    const handleDishDeleted = (id) => {
        setDishes(prev => prev.filter(dish => dish.id !== id));
    };

    const handleDelete = async (id) => {
        if (window.confirm('确定要删除这道菜吗？')) {
            try {
                await supabaseService.deleteDish(id);
                handleDishDeleted(id);
            } catch (err) {
                alert('删除失败，请重试');
            }
        }
    };

    const handleAdminLogin = () => {
        if (passwordInput === 'maoshuyijiaqin') {
            setIsAdmin(true);
            setShowAdminLogin(false);
            setPasswordInput('');
            setView('admin');
        } else {
            alert('密码错误');
        }
    };

    // Filter dishes based on category
    const filteredDishes = selectedCategory === '全部'
        ? dishes
        : dishes.filter(d => d.category === selectedCategory);

    return (
        <>
            {!entered && <Entrance onEnter={() => setEntered(true)} />}

            <div className="container">
                <header style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '2rem' }}>🍽️</span>
                        <h1 style={{ fontSize: '1.8rem', margin: 0 }}>电子点菜单</h1>
                    </div>

                    <nav style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', maxWidth: '100%' }}>
                        <button
                            className={view === 'menu' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setView('menu')}
                        >
                            全部
                        </button>
                        <button
                            className={view === 'random' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setView('random')}
                        >
                            今天吃什么
                        </button>
                        <button
                            className={view === 'ingredients' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setView('ingredients')}
                        >
                            冰箱搜菜
                        </button>
                        <button
                            className={view === 'search' ? 'btn btn-primary' : 'btn btn-secondary'}
                            onClick={() => setView('search')}
                        >
                            查找菜品
                        </button>

                        {!isAdmin ? (
                            <button className="btn" style={{ background: 'transparent', border: '1px solid #eee', padding: '10px' }} onClick={() => setShowAdminLogin(true)}>
                                ⚙️
                            </button>
                        ) : (
                            <button
                                className={view === 'admin' ? 'btn btn-primary' : 'btn btn-accent'}
                                onClick={() => setView('admin')}
                            >
                                管理
                            </button>
                        )}
                    </nav>
                </header>

                <div style={{ textAlign: 'center', marginBottom: '20px', padding: '0 10px' }}>
                    <p style={{
                        fontSize: '0.9rem',
                        color: '#888',
                        fontStyle: 'italic',
                        margin: 0,
                        lineHeight: '1.5'
                    }}>
                        “好了，该吃饭了。咱们今天吃点什么呢？”
                    </p>
                </div>

                {/* Configuration Warning (Non-blocking for debug) */}
                {!isConfigured && (
                    <div style={{ background: '#fff3cd', color: '#856404', padding: '10px', textAlign: 'center', marginBottom: '20px', borderRadius: '8px', fontSize: '0.9rem' }}>
                        ⚠️ <strong>调试模式</strong>: 使用本地演示数据
                    </div>
                )}

                <main style={{ paddingBottom: '40px' }}>
                    {loading && <div style={{ textAlign: 'center', padding: '40px' }}>加载美味中... 🍲</div>}
                    {error && <div style={{ textAlign: 'center', color: 'red', padding: '20px' }}>{error}</div>}

                    {!loading && !error && (
                        <>
                            {view === 'menu' && (
                                <>
                                    {/* Category Filter Bar */}
                                    <div style={{
                                        display: 'flex',
                                        gap: '8px',
                                        overflowX: 'auto',
                                        padding: '4px 4px 12px 4px',
                                        marginBottom: '10px',
                                        scrollbarWidth: 'none',
                                        msOverflowStyle: 'none'
                                    }}>
                                        {CATEGORIES.map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setSelectedCategory(cat)}
                                                style={{
                                                    padding: '6px 16px',
                                                    borderRadius: '20px',
                                                    border: 'none',
                                                    background: selectedCategory === cat ? 'var(--color-primary)' : 'white',
                                                    color: selectedCategory === cat ? 'white' : '#666',
                                                    cursor: 'pointer',
                                                    whiteSpace: 'nowrap',
                                                    fontWeight: '600',
                                                    fontSize: '0.9rem',
                                                    boxShadow: selectedCategory === cat ? '0 4px 10px rgba(255, 107, 107, 0.3)' : '0 2px 4px rgba(0,0,0,0.05)',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>

                                    {filteredDishes.length === 0 ? (
                                        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#999' }}>
                                            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🍽️</div>
                                            <p>该分类下暂无菜谱</p>
                                        </div>
                                    ) : (
                                        <MenuGrid dishes={filteredDishes} onDishClick={setSelectedRecipeDish} />
                                    )}
                                </>
                            )}

                            {view === 'random' && (
                                <Randomizer dishes={dishes} onDishClick={setSelectedRecipeDish} />
                            )}
                            {view === 'ingredients' && (
                                <IngredientMatcher dishes={dishes} />
                            )}
                            {view === 'search' && (
                                <DishSearch dishes={dishes} onDishClick={setSelectedRecipeDish} />
                            )}
                            {view === 'admin' && (
                                <AdminDashboard
                                    dishes={dishes}
                                    onDishAdded={handleDishAdded}
                                    onDishUpdated={handleDishUpdated}
                                    onDishDeleted={handleDelete}
                                />
                            )}
                        </>
                    )}
                </main>

                <footer style={{ textAlign: 'center', padding: '20px 0', color: '#aaa', fontSize: '0.8rem' }}>
                    Created by nyanyanyanyamii and Gemini 3
                </footer>

                {showAdminLogin && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000,
                        backdropFilter: 'blur(4px)'
                    }}>
                        <div className="card" style={{ width: '90%', maxWidth: '320px', textAlign: 'center' }}>
                            <h3>管理员验证</h3>
                            <p style={{ margin: '10px 0', color: '#666' }}>请输入密码：</p>
                            <input
                                type="password"
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                style={{ marginBottom: '20px', textAlign: 'center', letterSpacing: '4px' }}
                                autoFocus
                            />
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowAdminLogin(false)}>取消</button>
                                <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleAdminLogin}>确认</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {selectedRecipeDish && (
                <RecipeModal
                    dish={selectedRecipeDish}
                    onClose={() => setSelectedRecipeDish(null)}
                />
            )}
        </>
    );
}

export default App;
