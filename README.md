This is a project of a Helpdesk Ticket System for the Enterprise Web Frameworks module. 

The system allows users to register, log in, create, view, update and delete their own tickets. 

REQUIREMENTS
Node.js & npm | Runs the application
MongoDB Atlas | Hosts the database

TOOLS
MongoDB Compass | Manages the database
Express | npm install | Backend framework
Mongoose | npm install | MongoDB connection/models
bcrypt | npm install | Password hashing
jsonwebtoken | npm install | user authentication
Postman | API testing 

SETUP
1. Open the project in VS Code
2. Run cd backend in the terminal
3. Run npm install to download the dependencies
4. Create a .env file using .env.example as the template
5. Set PORT to 4000, enter your MongoDB connection string and generate a JWT secret. 

DATABASE SETUP
Create a MongoDB database called helpdesk-ticket-system with three collections: users, tickets and categories.

Add the following documentss to the categories collection:
- { name": "Hardware" }
- { name": "Software" }
- { name": "Network" }

Make sure the connection string points to the correct database.

RUNNING THE PROJECT
Run npm run dev from cd backend 

Open http://localhost:4000 in the browser. 
