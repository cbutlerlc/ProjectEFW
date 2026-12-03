import { Category } from '../models/category.model.js';

const getCategories = async (req, res) => {
    try {
        //retrieves all categories from MongoDB
        const categories = await Category.find();
         //returns categories as JSON if request succeeds
        return res.status(200).json(categories);
    } catch (error) {
         //returns server errors if request fails
        return res.status(500).json({
            message: "Internal Server error"
        });
    }
}

//leads the function for use in category.route.js
export {
    getCategories
};