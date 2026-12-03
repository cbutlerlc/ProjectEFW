import { Router } from "express";
import { verifyToken } from "../middleware/auth.middleware.js";

import {createTicket, getTickets, updateTicket, deleteTicket}
from "../controllers/ticket.controller.js";

const router = Router();

//POST request to create new ticket, GET request to retreive user's tickets
//PATCH request to update a ticket using its id, DELETE request to remove ticket using its id
router.post("/create", verifyToken, createTicket);
router.route('/getTickets').get(verifyToken, getTickets);
router.route('/update/:id').patch(verifyToken, updateTicket);
router.route('/delete/:id').delete(verifyToken, deleteTicket);

export default router;