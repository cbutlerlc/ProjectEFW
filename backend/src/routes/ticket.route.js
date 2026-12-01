import { Router } from "express";

import {createTicket, getTickets, updateTicket, deleteTicket}
from "../controllers/ticket.controller.js";

const router = Router();

router.post("/create", createTicket);
router.route('/getTickets').get(getTickets);
router.route('/update/:id').patch(updateTicket);
router.route('/delete/:id').delete(deleteTicket);

export default router;