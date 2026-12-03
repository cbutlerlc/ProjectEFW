import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/database.js";

//load environment variables from the .env file
dotenv.config({
    path: './.env'
});

//start the server
const startServer = async () => {
    try {
        //connects to MongoDB before starting the server
        await connectDB();

        //listens for errors from the express app
        app.on("error", (error) => {
            console.error("error", error);
            throw error;
        });

        //listen for incoming requests on the specified port
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
        });

    } catch (error) {
        console.error("Failed to connect to the database:", error);
        process.exit(1);
    }
};

//calls the server startup function
startServer();
