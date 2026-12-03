import {Router} from "express";

import {loginUser, registerUser, logoutUser}
from "../controllers/user.controller.js";

//creates an express router to handle user requests
const router = Router();

//POST request to register new account, login and receive a JWT and return a logout response
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(logoutUser);

//sends router for use in app.js
export default router;