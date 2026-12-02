import jwt from "jsonwebtoken";

//checking if the user has a valid token
export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Authentication required" });
    }

    //checking if a token was provided
    const token = authHeader.split(" " )[1];

    try {
        //extracts the token from the header
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //gets the user id from the verified token 
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Expired or Invalid token" });
    }
};