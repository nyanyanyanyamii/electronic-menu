import axios from 'axios';

// Configuration from environment variables
const API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY;
const BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID;
const TABLE_NAME = import.meta.env.VITE_AIRTABLE_TABLE_NAME || 'Menu';

const client = axios.create({
    baseURL: `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}`,
    headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
    },
});

// Map Airtable record to App internal model
const mapRecordToDish = (record) => {
    const fields = record.fields;
    return {
        id: record.id,
        name: fields.Name || '未命名',
        image: fields.Image || 'https://via.placeholder.com/300?text=No+Image',
        category: fields.Category || '其他',
        ingredients: fields.Ingredients ? fields.Ingredients.split(/[,，、]+/).map(s => s.trim()) : [],
        taste: fields.Taste || '',
        created: fields.Created
    };
};

export const airtableService = {
    // Get all dishes
    fetchDishes: async () => {
        if (!API_KEY || !BASE_ID) {
            console.warn('Airtable configuration missing. Using empty list.');
            return [];
        }
        try {
            const response = await client.get('?sort%5B0%5D%5Bfield%5D=Created&sort%5B0%5D%5Bdirection%5D=desc');
            return response.data.records.map(mapRecordToDish);
        } catch (error) {
            console.error('Error fetching dishes:', error);
            throw error;
        }
    },

    // Add a new dish
    createDish: async (dishData) => {
        const fields = {
            Name: dishData.name,
            Image: dishData.image,
            Category: dishData.category,
            Ingredients: dishData.ingredients.join(', '), // Join array back to string
            Taste: dishData.taste
        };

        try {
            const response = await client.post('', { fields });
            return mapRecordToDish(response.data);
        } catch (error) {
            console.error('Error creating dish:', error);
            throw error;
        }
    },

    // Delete a dish
    deleteDish: async (id) => {
        try {
            await client.delete(`/${id}`);
            return id;
        } catch (error) {
            console.error('Error deleting dish:', error);
            throw error;
        }
    }
};
