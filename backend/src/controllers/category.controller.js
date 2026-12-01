import { Category } from '../models/category.model.js';

// Read all categories
const getCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error"
        });
    }
}

export {
    getCategories
};