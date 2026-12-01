import { Ticket } from '../models/ticket.model.js';
import { Category } from '../models/category.model.js'

//create a ticket
const createTicket = async (req, res) => {
    try {
        const { title, description, category, priority, status } = req.body;

        if (!title || !description || !category || !priority || !status) {
            return res.status(400).json({ message: 'Title, description, category, priority and status are required' });
        }
        const ticket = await Ticket.create({
            title,
            description,
            category,
            priority,
            status
        });
        return res.status(201).json({
            message: "ticket created successfully", post
        });
    
    } catch (error) {
    return res.status(500).json({
        message: "Internal Server error", error
    });
}
}
// Read all tickets
const getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find().populate("category", "name");
        return res.status(200).json(tickets);
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error", error
        });
    }
}

const updateTicket = async (req, res) => {
    try {
        //basic validation to check if the body is empty
        if(Object.keys(req.body).length === 0){
            return res.status(400).json({ message: 'Request body is empty' });
        }
        const post = await Post.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after" });
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
         
        return res.status(200).json({
            message: "Post updated successfully",
            post
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error",
            error
        });
    }
};

const deleteTicket = async (req, res) => {
    try {
        const deleted = await Post.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Post not found' });
        }
        return res.status(200).json({
            message: "Post deleted successfully",
            deleted
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error",
            error
        });
    }
};
export {
    createTicket,
    getTicket,
    updateTicket,
    deleteTicket
};