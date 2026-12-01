import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const registerUser = async (req, res) => {
    try {
        const { username, password, email } = req.body;

        // basic validation
        if (!username || !password || !email) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        // check password length before hashing
        if (typeof password !== "string" ||
            password.length < 6 ||
            Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                message: "Password must be at least 6 characters and no more than 72 bytes"
            });
        }

        // check if username and email are valid
        if (typeof username !== "string" ||
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({
                message: "Invalid username or email"
            });
        }

        // check if user already exists
        const existing = await User.findOne({
            $or: [
                { username: username.trim().toLowerCase() },
                { email: email.trim().toLowerCase() }
            ]
        });

        if (existing) {
            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        // hash the password before saving it
        const hashedPassword = await bcrypt.hash(password, 10);

        // create new user
        const user = await User.create({
            username,
            password: hashedPassword,
            email
        });

        res.status(201).json({
            message: "User registered successfully",
            id: user._id,
            email: user.email,
            username: user.username
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid user details"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // check login details were provided
        if (!email || !password ||
            typeof email !== "string" ||
            typeof password !== "string") {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // find the user by email
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        // compare entered password with hashed password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        // create token which expires after one hour
        const token = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "User logged in",
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const logoutUser = async (req, res) => {
    // frontend removes the token when logging out
    res.status(200).json({
        message: "User logged out"
    });
};

export { registerUser, loginUser, logoutUser };