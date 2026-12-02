import { Router } from "express";
import { verifyToken } from "../middleware/auth.middleware.js";

import {createTicket, getTickets, updateTicket, deleteTicket}
from "../controllers/ticket.controller.js";

const router = Router();

router.post("/create", verifyToken, createTicket);
router.route('/getTickets').get(verifyToken, getTickets);
router.route('/update/:id').patch(verifyToken, updateTicket);
router.route('/delete/:id').delete(verifyToken, deleteTicket);

export default router;