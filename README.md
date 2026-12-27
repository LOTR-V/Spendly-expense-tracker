
# Spendly – Personal Expense Tracker

A personal expense tracking application built using Node.js, Express.js, MongoDB, and EJS.

## Features

- User Registration and Login
- Session-Based Authentication
- User-Specific Expense Management
- Create, Read, Update and Delete Expenses
- Secure Password Hashing
- MongoDB Database Integration
- EJS Templating

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- CSS
- Express Session
- Bcrypt

## Installation

1. Clone the repository:

   git clone https://github.com/LOTR-V/Spendly-expense-tracker.git

2. Navigate to the project directory:

   cd Spendly-expense-tracker

3. Install dependencies:

   npm install

4. Create a `.env` file in the root directory:

   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   SESSION_SECRET=your_session_secret

5. Start the application:

   npm start

## Security

- Environment variables are used for sensitive configuration.
- Passwords are hashed before storing them.
- Users can access only their own expenses.

## Author

Vikas Gupta


## Screenshots

### 1. Expense Dashboard
![Expense Dashboard](screenshots/dashboard.png)

### 2. Add Expense
![Add Expense](screenshots/add-expense.png)

### 3. Expense Details
![Expense Details](screenshots/expense-details.png)

### 4. Update Expense
![Update Expense](screenshots/update-expense.png)

