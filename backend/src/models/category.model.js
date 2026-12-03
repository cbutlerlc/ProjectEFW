import mongoose, { Schema } from "mongoose";

// schema for ticket categories
const categorySchema = new Schema(
    {
        // name of the category
        //prevents duplicate names, makes categories mandatory
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            //restriction of the available names
            enum: ["Hardware", "Software", "Network"]
        }
    },

    {
        timestamps: true
    }
);

// export category model to use in other files
export const Category = mongoose.model("Category", categorySchema);