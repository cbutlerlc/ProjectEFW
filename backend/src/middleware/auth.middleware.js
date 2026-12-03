import jwt from "jsonwebtoken";

//checking if the user has a valid token
export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    //gets the authorisation header from a request
    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Authentication required" });
    }

    //removes bearer from header to retrieve a token
    const token = authHeader.split(" " )[1];

    try {
        //verifies the token uses JWT secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //gets the user id from the verified token 
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Expired or Invalid token" });
    }
};