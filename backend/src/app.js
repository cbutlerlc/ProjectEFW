import express from 'express';
//used to locate the frontend
import path from "node:path";

//create the express app
const app = express();

//locate the frontend folder
const frontendPath = path.resolve(process.cwd(), "../frontend");

//lets the server to receive JSON data
app.use(express.json());

//lets frontend files serve through express
app.use(express.static(frontendPath));

//router imports
import userRoutes from './routes/user.route.js';
import ticketRoutes from './routes/ticket.route.js';
import categoryRoutes from './routes/category.route.js';

//user registration and login/logout routes
app.use('/api/v1/users', userRoutes);

//helpdesk ticket routes
app.use('/api/v1/tickets', ticketRoutes);

//ticket category routes
app.use('/api/v1/categories', categoryRoutes);

//simple GET route to test if the server works
app.get('/hello', (req, res) => {
    res.send(`<h1>Hello Conor!</h1>`);
});

//returns basic HTML response
app.get('/about', (req, res) => {
    res.send(`<h1>About This</h1>`);
});

app.get('/student', (req, res) => {
    res.send(`<h1>About This</h1>`);
});

export default app;