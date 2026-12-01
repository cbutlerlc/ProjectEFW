import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/database.js";

// Load environment variables from the .env file
dotenv.config({
    path: './.env'
});

// Start the server
const startServer = async () => {
    try {
        // Connect to MongoDB before starting the server
        await connectDB();

        app.on("error", (error) => {
            console.error("error", error);
            throw error;
        });

        // Listen for incoming requests on the specified port
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
        });

    } catch (error) {
        console.error("Failed to connect to the database:", error);
        process.exit(1);
    }
};

// Call the function
startServer();
