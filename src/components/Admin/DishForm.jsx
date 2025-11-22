
import React, { useState, useRef, useEffect } from 'react';
import { supabaseService } from '../../services/supabaseService';
import { FORM_CATEGORIES } from '../../constants/categories';
import '../../styles/main.css';

const DishForm = ({ onDishAdded, initialData = null, onCancel = null }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: FORM_CATEGORIES[0],
        ingredients: '',
        taste: '',
        recipe: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    // Populate form when initialData changes (Edit mode)
    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || '',
                category: initialData.category || FORM_CATEGORIES[0],
                ingredients: Array.isArray(initialData.ingredients) ? initialData.ingredients.join(', ') : (initialData.ingredients || ''),
                taste: initialData.taste || '',
                recipe: initialData.recipe || ''
            });
            setPreviewUrl(initialData.image || '');
        } else {
            // Reset if switching back to add mode
            setFormData({
                name: '',
                category: FORM_CATEGORIES[0],
                ingredients: '',
                taste: '',
                recipe: ''
            });
            setPreviewUrl('');
            setImageFile(null);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            // Create local preview
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name) return alert('请输入菜名');

        setSubmitting(true);
        try {
            let imageUrl = initialData ? initialData.image : '';

            // 1. Upload new image if selected
            if (imageFile) {
                imageUrl = await supabaseService.uploadImage(imageFile);
            }

            const dishData = {
                ...formData,
                image: imageUrl,
                ingredients: formData.ingredients
                    ? formData.ingredients.split(/[,，\s]+/).filter(t => t.trim())
                    : []
            };

            if (initialData) {
                // Update existing dish
                const updatedDish = await supabaseService.updateDish(initialData.id, dishData);
                onDishAdded(updatedDish); // Reusing this prop name for simplicity, or we can rename it to onSubmit
                alert('修改成功！');
            } else {
                // Create new dish
                const newDish = await supabaseService.createDish(dishData);
                onDishAdded(newDish);
                alert('添加成功！');

                // Reset form only on add
                setFormData({
                    name: '',
                    category: FORM_CATEGORIES[0],
                    ingredients: '',
                    taste: '',
                    recipe: ''
                });
                setImageFile(null);
                setPreviewUrl('');
                if (fileInputRef.current) fileInputRef.current.value = '';
            }

        } catch (error) {
            console.error(error);
            alert(initialData ? '修改失败' : '添加失败');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h3 style={{ marginBottom: '20px' }}>
                {initialData ? '✏️ 修改菜谱' : '📝 添加新菜谱'}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        菜名 <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="例如：红烧肉"
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        菜品图片 <span style={{ color: '#999', fontWeight: 'normal' }}>(选填)</span>
                    </label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        ref={fileInputRef}
                        style={{ width: '100%', padding: '10px', border: '1px dashed #ccc', borderRadius: '4px', background: '#fafafa' }}
                    />
                    {previewUrl && (
                        <div style={{ marginTop: '10px', width: '100%', height: '200px', overflow: 'hidden', borderRadius: '8px' }}>
                            <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    )}
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        分类 <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    >
                        {FORM_CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        配料 <span style={{ color: '#999', fontWeight: 'normal' }}>(选填, 用逗号分隔)</span>
                    </label>
                    <input
                        type="text"
                        name="ingredients"
                        value={formData.ingredients}
                        onChange={handleChange}
                        placeholder="例如：五花肉, 冰糖, 生姜"
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        口味 <span style={{ color: '#999', fontWeight: 'normal' }}>(选填)</span>
                    </label>
                    <input
                        type="text"
                        name="taste"
                        value={formData.taste}
                        onChange={handleChange}
                        placeholder="例如：甜咸, 软糯"
                        style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        食谱 <span style={{ color: '#999', fontWeight: 'normal' }}>(选填)</span>
                    </label>
                    <textarea
                        name="recipe"
                        value={formData.recipe}
                        onChange={handleChange}
                        placeholder="在此输入详细的烹饪步骤..."
                        rows="6"
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '4px',
                            border: '1px solid #ddd',
                            resize: 'vertical',
                            fontFamily: 'inherit'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={submitting}
                        style={{ flex: 1 }}
                    >
                        {submitting ? '提交中...' : (initialData ? '保存修改' : '确认添加')}
                    </button>

                    {initialData && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="btn"
                            style={{ background: '#eee', color: '#333' }}
                        >
                            取消
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default DishForm;
