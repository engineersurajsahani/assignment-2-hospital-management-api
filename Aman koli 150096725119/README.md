# MedConnect: Hospital Management System

A full-stack application for managing hospital directories. Features a robust Node.js/Express REST API and a beautiful, dynamic Vanilla JS frontend.

## Features

- **Authentication**: Secure user registration, login, and logout using Passport.js and bcrypt.
- **Hospital Directory**: Create, read, update, and delete (CRUD) hospital records.
- **Frontend Dashboard**: Beautiful glassmorphism UI served statically from the backend.
- **Database**: MongoDB integration via Mongoose.

## Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally on your machine.

*Mac users can start MongoDB using Homebrew:*
```bash
brew services start mongodb-community
```

## Installation

1. Open a terminal in the `backend` directory (if you have a `package.json` there) or the root directory.
2. Install the required dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Make sure your local MongoDB instance is running.
2. Start the backend server (run this from the root directory of the project):
   ```bash
   node backend/server.js
   ```
3. Open your browser and navigate to:
   [http://localhost:3000](http://localhost:3000)

## API Endpoints

### Authentication
- `POST /register`: Register a new user (Requires `name`, `email`, `password`)
- `POST /login`: Login (Requires `email`, `password`)
- `POST /logout`: Logout current user
- `GET /profile`: Get logged-in user profile

### Hospitals
- `GET /hospitals`: Retrieve all hospitals
- `GET /hospitals/available`: Retrieve hospitals with available beds
- `GET /hospitals/:id`: Retrieve a specific hospital by ID
- `POST /hospitals`: Add a new hospital (Requires `name`, `city`, `totalBeds`, `availableBeds`)
- `PUT /hospitals/:id`: Update an existing hospital
- `DELETE /hospitals/:id`: Delete a hospital

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Authentication**: Passport.js (Local Strategy), Express-Session
