import { Router } from "express";
import { registerUser, loginUser, logoutUser}
from "../controllers/user.controller.js";

const router = Router();

// routes for registering, logging in and logging out
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

export default router;