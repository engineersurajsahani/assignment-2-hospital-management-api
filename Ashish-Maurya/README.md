# Hospital Management API

A RESTful API to manage Hospitals and User Authentication, built with Node.js, Express, Passport (local strategy), Bcrypt, and MongoDB (via Mongoose).

## Folder Structure

```
hospital-management-api/
├── config/
│   ├── db.js            # MongoDB connection
│   └── passport.js      # passport-local strategy
├── models/
│   ├── User.js
│   └── Hospital.js
├── controllers/
│   ├── authController.js
│   └── hospitalController.js
├── routes/
│   ├── authRoutes.js
│   └── hospitalRoutes.js
├── middleware/
│   ├── logger.js         # request logging middleware
│   └── auth.js            # ensureAuthenticated guard
├── server.js
├── package.json
└── .env.example
```

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in real values:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/hospital_management
   SESSION_SECRET=some_long_random_string
   ```
3. Make sure MongoDB is running locally (or point `MONGO_URI` at MongoDB Atlas).
4. Start the server:
   ```
   npm run dev    # with nodemon
   # or
   npm start
   ```

## API Endpoints

| Method | Endpoint            | Auth required | Description                                   |
|--------|----------------------|:---:|------------------------------------------------|
| POST   | /register             | No  | Register a new user and store details in MongoDB |
| POST   | /login                 | No  | Login using username & password (passport-local) |
| POST   | /logout                | Yes | End the session (bonus route)                 |
| GET    | /                       | No  | Welcome route ("Welcome to Hospital APIs")     |
| GET    | /hospitals              | No  | Get list of all hospitals                      |
| GET    | /hospitals/available    | No  | Get hospitals that have availableBeds > 0      |
| GET    | /hospitals/:id          | No  | Get hospital by ID                              |
| POST   | /hospitals              | Yes | Add a new hospital                              |
| PUT    | /hospitals/:id          | Yes | Update hospital details                         |
| DELETE | /hospitals/:id          | Yes | Delete hospital by ID                           |

> Write operations (`POST`, `PUT`, `DELETE` on `/hospitals`) require a logged-in session — call `/login` first. Postman will keep the session cookie automatically as long as "Automatically follow redirects" / cookie jar is enabled (default).

## Example Requests

**Register**
```
POST /register
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "secret123"
}
```

**Login**
```
POST /login
{
  "username": "admin",
  "password": "secret123"
}
```

**Create hospital** (requires login)
```
POST /hospitals
{
  "name": "City General Hospital",
  "city": "Mumbai",
  "totalBeds": 200,
  "availableBeds": 45
}
```

## Notes on implementation choices

- Passwords are hashed with `bcryptjs` before saving (never stored in plain text).
- Auth uses `passport-local` + `express-session`, so once you `/login`, the session cookie authorizes subsequent write requests — no token to manage manually.
- `/hospitals/available` is registered **before** `/hospitals/:id` in the router, otherwise Express would treat `available` as an `:id`.
- All DB calls use `async/await`.
- Proper status codes are used throughout: `200` (OK), `201` (Created), `400` (Bad Request), `401` (Unauthorized), `404` (Not Found), `500` (Server Error).
- `middleware/logger.js` logs every request's method, URL, status code, and response time.
