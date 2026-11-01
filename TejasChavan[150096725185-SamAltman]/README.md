# Hospital Management API (Assignment 2)

A full-stack Hospital Management System API, built with a Node.js/Express backend and a Vite frontend.

## Project Structure

The project is divided into two main parts:
- **Backend**: Contains the Node.js/Express API logic, database configuration, and routes.
- **Frontend**: Contains the Vite-based client application.

```
assignment-2-hospital-management-api/
├── Backend/                 # Backend API source code
│   ├── config/              # Database configuration (MongoDB)
│   ├── middleware/          # Custom Express middlewares
│   ├── models/              # Mongoose schema definitions
│   └── routes/              # API routes (auth, hospitals)
├── frontend/                # Vite Frontend application
├── server.js                # Entry point for the backend server
├── package.json             # Root dependencies (Backend)
└── Assignment 2.txt         # Assignment details
```

## Technologies Used

### Backend
- **Node.js & Express**: API framework.
- **MongoDB & Mongoose**: Database and ODM.
- **Passport.js & Local Strategy**: Authentication.
- **bcryptjs**: Password hashing.
- **cors**: Cross-Origin Resource Sharing middleware.
- **dotenv**: Environment variable management.

### Frontend
- **Vite**: Next-generation frontend tooling.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB instance (local or Atlas)

### Backend Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Environment Variables**:
   Create a `.env` file in the root directory or `Backend/config` as expected by the DB config, and provide your MongoDB connection URI and other required variables.

3. **Start the server**:
   ```bash
   node server.js
   ```
   The backend server will run on port `4000`.

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```
2. **Install frontend dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /` - Welcome message.
- `/*` - Authentication APIs (e.g., login, register) - Defined in `authRoutes`.
- `/hospitals/*` - Hospital-related APIs - Defined in `hospitalRoutes`.

