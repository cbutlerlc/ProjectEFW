import { Ticket } from "../models/ticket.model.js";

//create a ticket
const createTicket = async (req, res) => {
    try {
        const { title, description, category, priority, status, owner } = req.body;

        if (!title || !description || !category || !priority || !status || !owner) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const ticket = await Ticket.create({
            title,
            description,
            category,
            priority,
            status,
            owner
        });
        return res.status(201).json({
            message: "ticket created successfully", ticket
        });

    } catch (error) {
    return res.status(500).json({
        message: "Internal Server error"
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
            message: "Internal Server error"
        });
    }
}

const updateTicket = async (req, res) => {
    try {
        //basic validation to check if the body is empty
        if(Object.keys(req.body).length === 0){
            return res.status(400).json({ message: 'Request body is empty' });
        }
        const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after" });
        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        return res.status(200).json({
            message: "Ticket updated successfully",
            ticket
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error"
        });
    }
};

const deleteTicket = async (req, res) => {
    try {
        const deleted = await Ticket.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Ticket not found' });
        }
        return res.status(200).json({
            message: "Ticket deleted successfully",
            deleted
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error"
        });
    }
};
export {
    createTicket,
    getTickets,
    updateTicket,
    deleteTicket
};