import { Ticket } from "../models/ticket.model.js";

//create a ticket
const createTicket = async (req, res) => {
    try {
        const { title, description, category, priority, status } = req.body;
        const owner = req.userId;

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
        const tickets = await Ticket.find({ owner: req.userId }).populate("category", "name");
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
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        //check if the user owns the ticket
        if (!ticket.owner || ticket.owner.toString() !== req.userId) {
            return res.status(403).json({ message: 'You do not own this ticket' });
        }

        //prevent closed tickets from being updated
        if (ticket.status === "Closed") {
            return res.status(400).json({ message: 'Closed tickets cannot be updated' });
        }

        const updatedTicket = await Ticket.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                description: req.body.description,
                category: req.body.category,
                priority: req.body.priority,
                status: req.body.status
            },
            { returnDocument: "after", runValidators: true }
        );

        return res.status(200).json({
            message: "Ticket updated successfully",
            ticket: updatedTicket
        });
    } catch (error) {
        return res.status(500).json({
            message: "Internal Server error"
        });
    }
};

const deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        //check if the user owns the ticket
        if (!ticket.owner || ticket.owner.toString() !== req.userId) {
            return res.status(403).json({ message: 'You do not own this ticket' });
        }

        //prevent closed tickets from being deleted
        if (ticket.status === "Closed") {
            return res.status(400).json({ message: 'Closed tickets cannot be deleted' });
        }

        await ticket.deleteOne();

        return res.status(200).json({
            message: "Ticket deleted successfully",
            deleted: ticket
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