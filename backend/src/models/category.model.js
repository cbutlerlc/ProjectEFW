import mongoose, { Schema } from "mongoose";

// schema for ticket categories
const categorySchema = new Schema(
    {
        // name of the category
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            enum: ["Hardware", "Software", "Network"]
        }
    },

    {
        timestamps: true
    }
);

// export category model to use in other files
export const Category = mongoose.model("Category", categorySchema);