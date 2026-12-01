import express from 'express';
import path from "node:path";

// Create the Express application
const app = express();

// Locate the frontend folder
const frontendPath = path.resolve(process.cwd(), "../frontend");

// Allow the server to receive JSON data
app.use(express.json());

// Allow Express to access HTML, CSS and JavaScript files
app.use(express.static(frontendPath));

// Router imports
//import userRoutes from './routes/user.route.js';
//import ticketRoutes from './routes/ticket.route.js';
//import categoryRoutes from './routes/category.route.js';

// User registration and login routes
//app.use('/api/v1/users', userRoutes);

// Helpdesk ticket routes
//app.use('/api/v1/tickets', ticketRoutes);

// Ticket category routes
//app.use('/api/v1/categories', categoryRoutes);

app.get('/hello', (req, res) => {
    res.send(`<h1>Hello Conor!</h1>`);
});

app.get('/about', (req, res) => {
    res.send(`<h1>About This</h1>`);
});

app.get('/student', (req, res) => {
    res.send(`<h1>About This</h1>`);
});

// Export the application for index.js
export default app;