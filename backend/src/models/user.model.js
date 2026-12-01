import mongoose, { Schema } from "mongoose";

// schema for the user
const userSchema = new Schema(
    {
        // each user needs a unique username
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            minLength: 1,
            maxLength: 30
        },

        // increased max length to fit the bcrypt password
        password: {
            type: String,
            required: true,
            minLength: 6,
            maxLength: 100
        },

        // prevents users registering with the same email
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        }
    },

    {
        // keeps track of when a user was created or updated
        timestamps: true 
    }
);

// export user model so we can use it in other files
export const User = mongoose.model("User", userSchema);