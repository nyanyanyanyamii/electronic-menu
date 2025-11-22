import { createClient } from '@supabase/supabase-js';

// Configuration from environment variables
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabase = null;

if (SUPABASE_URL && SUPABASE_KEY) {
    supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
}

export const supabaseService = {
    // Get all dishes
    fetchDishes: async () => {
        if (!supabase) {
            console.warn('Supabase configuration missing.');
            return [];
        }

        const { data, error } = await supabase
            .from('menu')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching dishes:', error);
            throw error;
        }

        return data || [];
    },

    // Add a new dish
    createDish: async (dishData) => {
        if (!supabase) throw new Error('Supabase not configured');

        const { data, error } = await supabase
            .from('menu')
            .insert([
                {
                    name: dishData.name,
                    image: dishData.image,
                    category: dishData.category,
                    ingredients: dishData.ingredients, // Array
                    taste: dishData.taste,
                    recipe: dishData.recipe
                }
            ])
            .select();

        if (error) {
            console.error('Error creating dish:', error);
            throw error;
        }

        return data[0];
    },

    // Update a dish
    updateDish: async (id, updates) => {
        if (!supabase) throw new Error('Supabase not configured');

        const { data, error } = await supabase
            .from('menu')
            .update(updates)
            .eq('id', id)
            .select();

        if (error) {
            console.error('Error updating dish:', error);
            throw error;
        }

        if (!data || data.length === 0) {
            throw new Error('Update failed: No data returned. Check RLS policies.');
        }

        return data[0];
    },

    // Delete a dish
    deleteDish: async (id) => {
        if (!supabase) throw new Error('Supabase not configured');

        const { error } = await supabase
            .from('menu')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting dish:', error);
            throw error;
        }

        return id;
    },
    /**
     * 上传图片到 Supabase Storage
     * @param {File} file - 要上传的文件对象
     * @returns {Promise<string>} - 返回图片的公开 URL
     */
    async uploadImage(file) {
        try {
            // 生成唯一文件名: timestamp_random_filename
            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${fileName}`;

            const { data, error } = await supabase.storage
                .from('dish-images')
                .upload(filePath, file);

            if (error) {
                throw error;
            }

            // 获取公开链接
            const { data: { publicUrl } } = supabase.storage
                .from('dish-images')
                .getPublicUrl(filePath);

            return publicUrl;
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    }
};
