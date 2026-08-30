# Hospital Management API

A RESTful API built with **Node.js**, **Express.js**, **MongoDB** (Mongoose), **Passport.js** (passport-local strategy), and **Bcrypt**.

---

## 📌 Features

- **User Authentication**: User registration with `bcryptjs` password hashing and login via `passport-local` authentication strategy.
- **Hospital Management**: Full CRUD capabilities for hospital records (name, city, totalBeds, availableBeds).
- **Available Beds Filtering**: `GET /hospitals/available` endpoint to retrieve hospitals where `availableBeds > 0`.
- **Request Logging Middleware**: Global request logger displaying timestamp, HTTP method, and requested URL.
- **Async/Await Mongoose Queries**: Wrapped in clean `try/catch` blocks with robust error handling and HTTP status code responses (`201`, `400`, `404`, `500`).

---

## 📂 Folder Structure

```text
Hospital Management API/
├── config/
│   ├── db.js              # MongoDB local connection via Mongoose
│   └── passport.js        # Passport-local strategy configuration
├── controllers/
│   ├── authController.js  # User register and login controllers
│   └── hospitalController.js # Hospital CRUD controllers
├── middleware/
│   └── logger.js          # Request logging middleware
├── models/
│   ├── Hospital.js        # Mongoose schema for Hospital
│   └── User.js            # Mongoose schema for User
├── routes/
│   ├── authRoutes.js      # Authentication routes (/register, /login)
│   └── hospitalRoutes.js  # Hospital management routes
├── .env                   # Environment variables (PORT, MONGO_URI, SESSION_SECRET)
├── .env.example           # Example environment file template
├── .gitignore             # Git ignore file
├── package.json           # Project dependencies & scripts
├── README.md              # Documentation & setup guide
├── server.js              # Application entry point
└── Hospital_Management_API.postman_collection.json # Postman collection export
```

---

## 🛠️ Installation & Setup Guide

### 1. Install Dependencies
Navigate into the project directory and install the required npm packages:
```bash
cd "Desktop/assignment-2-hospital-management-api/Hospital Management API"
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/hospital_management
SESSION_SECRET=super_secret_hospital_session_key_2026
```

### 3. Ensure Local MongoDB is Running
Make sure your local MongoDB service is active. Default URI:
`mongodb://localhost:27017/hospital_management`

### 4. Run the Server
- **Production Mode**:
  ```bash
  npm start
  ```
- **Development Mode** (with nodemon):
  ```bash
  npm run dev
  ```

Server will run at `http://localhost:3000`.

---

## 📖 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Welcome message ("Welcome to Hospital APIs") |
| `POST` | `/register` | Register new user (hashes password with bcrypt) |
| `POST` | `/login` | Login user (verifies credentials via passport-local) |
| `GET` | `/hospitals` | Get list of all hospitals |
| `GET` | `/hospitals/available` | Get hospitals with available beds (`availableBeds > 0`) |
| `GET` | `/hospitals/:id` | Get hospital details by ID |
| `POST` | `/hospitals` | Add a new hospital |
| `PUT` | `/hospitals/:id` | Update hospital details |
| `DELETE` | `/hospitals/:id` | Delete hospital by ID |

---

## 🧪 Postman Examples

### 1. Register User (`POST /register`)
- **URL**: `http://localhost:3000/register`
- **Body** (JSON):
  ```json
  {
    "username": "dr_smith",
    "email": "smith@hospital.com",
    "password": "securepassword123"
  }
  ```
- **Response** (`201 Created`):
  ```json
  {
    "message": "User registered successfully",
    "user": {
      "id": "66d123456789abcdef123456",
      "username": "dr_smith",
      "email": "smith@hospital.com"
    }
  }
  ```

### 2. Login User (`POST /login`)
- **URL**: `http://localhost:3000/login`
- **Body** (JSON):
  ```json
  {
    "username": "dr_smith",
    "password": "securepassword123"
  }
  ```
- **Response** (`200 OK`):
  ```json
  {
    "message": "Login successful",
    "user": {
      "id": "66d123456789abcdef123456",
      "username": "dr_smith",
      "email": "smith@hospital.com"
    }
  }
  ```

### 3. Add New Hospital (`POST /hospitals`)
- **URL**: `http://localhost:3000/hospitals`
- **Body** (JSON):
  ```json
  {
    "name": "City General Hospital",
    "city": "Chicago",
    "totalBeds": 150,
    "availableBeds": 25
  }
  ```
- **Response** (`201 Created`):
  ```json
  {
    "_id": "66d987654321fedcba654321",
    "name": "City General Hospital",
    "city": "Chicago",
    "totalBeds": 150,
    "availableBeds": 25,
    "createdAt": "2026-08-30T15:30:00.000Z",
    "updatedAt": "2026-08-30T15:30:00.000Z"
  }
  ```

### 4. Get Available Hospitals (`GET /hospitals/available`)
- **URL**: `http://localhost:3000/hospitals/available`
- **Response** (`200 OK`):
  ```json
  [
    {
      "_id": "66d987654321fedcba654321",
      "name": "City General Hospital",
      "city": "Chicago",
      "totalBeds": 150,
      "availableBeds": 25
    }
  ]
  ```

### 5. Update Hospital Details (`PUT /hospitals/:id`)
- **URL**: `http://localhost:3000/hospitals/66d987654321fedcba654321`
- **Body** (JSON):
  ```json
  {
    "availableBeds": 30
  }
  ```
- **Response** (`200 OK`)

### 6. Delete Hospital (`DELETE /hospitals/:id`)
- **URL**: `http://localhost:3000/hospitals/66d987654321fedcba654321`
- **Response** (`200 OK`):
  ```json
  {
    "message": "Hospital deleted successfully"
  }
  ```
