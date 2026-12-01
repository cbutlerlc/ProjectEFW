import mongoose, { Schema } from "mongoose";

// schema for helpdesk tickets
const ticketSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxLength: 100
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxLength: 1000
        },

        // links the ticket to a category
        category: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },

        // only allows these three priorities
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium",
            required: true
        },

        // new tickets are open by default
        status: {
            type: String,
            enum: ["Open", "In Progress", "Resolved", "Closed"],
            default: "Open",
            required: true
        },

        // keeps track of who created the ticket
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },

    {
        timestamps: true
    }
);

// export ticket model to use in other files
export const Ticket = mongoose.model("Ticket", ticketSchema);