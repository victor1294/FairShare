

FairShare
A lightweight, full-stack web application designed to help groups log expenses and automatically calculate balances to see who owes what. Built as a collaborative team project to master the core principles of full-stack development, database architecture, and API integration.

Features

Group Member Management: Easily add members to the active splitting pool.

Expense Logging: Track descriptions, exact costs, and assign the payment to a specific group member.

Live Expense Ledger: Dynamic history view displaying all transaction details cleanly.

Automated Settlement Calculation: Real-time backend math engine that computes individual balances based on total expenditures and target shares.

 Tech Stack & Architecture

This project is built using a decoupled architecture separating layout, operational business logic, and relational data storage.

[Frontend UI] <─── HTTP / JSON ───> [Express API Server] <─── SQL Queries ───> [SQLite DB] (HTML/CSS/JS) (Node.js Engine) (expenses.db) 

Frontend: Vanilla JavaScript, HTML5, and CSS3 (Flexbox/Grid layout).

Backend: Node.js with the Express framework for RESTful API routing.

Database: SQLite3 for relational data storage and structured querying via Foreign Keys.

Project Structure

Plaintext

├── database.js # SQLite configuration, schema creation, and database connection ├── server.js # Node.js Express server configuration and API route logic ├── package.json # Node.json dependency declarations ├── expenses.db # Auto-generated local relational database file └── public/ # Frontend client assets directory ├── index.html # Application UI layout structure ├── style.css # Dashboard styling and layout parameters └── app.js # Client-side state handling and asynchronous API fetch operations 

 Installation & Setup Guide

Follow these steps to deploy and run the application locally on your machine.

Prerequisites

Ensure you have Node.js installed on your computer.

Step 1: Clone and Navigate

Create a directory with the source files and open your terminal interface inside that folder.

Step 2: Install Dependencies

Run the package installer command to download required runtime binaries (express and sqlite3):

Bash

npm install 

Step 3: Launch the Server

Execute the server script to initialize the SQLite databases and spin up the backend listening port:

Bash

node server.js 

Step 4: Access the Dashboard

Open your preferred web browser and navigate to the application dashboard:

http://localhost:3000 

 API Documentation Reference

The backend exposes the following internal endpoints handling core system transactions:

EndpointMethodPayload Data (JSON)System Response Description/api/usersPOST{ "name": "string" }Registers a new member into the system./api/usersGETNoneReturns an array containing all active registered group members./api/expensesPOST{ "description": "str", "amount": 0.00, "payer_id": 1 }Commits a financial transaction instance to the database records./api/summaryGETNoneProcesses total ledger metrics and calculates negative/positive settlement balances.

👥 The Team & Contributions

This project was built by a collaborative team of six developers, utilizing structured engineering sub-teams to streamline system integration.

Project Lead & Integrator: Handles system architecture, Git synchronization, code reviews, and integration architecture bridge.

Frontend Sub-Team (2 Developers): Responsible for UI wireframing, semantic HTML setup, client layout styling, and asynchronous API integration.

Backend Sub-Team (2 Developers): Built the Express application server routing engine, request validation rules, and automated ledger splitting algorithms.

Database Sub-Team (1 Developer): Designed relational schemas, table mapping parameters, Foreign Key constraints, and internal SQLite interactions.