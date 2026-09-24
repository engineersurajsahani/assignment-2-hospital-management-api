# Hospitals API

Live Link: https://aditya-kumbhar-assignment-2-hospital.onrender.com

A simple Express.js REST API for managing hospital records, with username/password authentication using Passport.js.

## Features

- User registration
- Local (username/password) authentication via Passport
- CRUD operations for hospitals
- Request logging middleware

## Tech Stack

- **Node.js** / **Express** — server framework
- **Passport.js** (`passport-local`) — authentication
- **bcrypt** — password hashing (auth variant)

## Project Structure

```
.
├── server.js           # Main app — in-memory version (no DB)
├── passport.js          # Passport local strategy — DB-backed (Mongoose User model)
├── authmiddleware.js    # Standalone request logger middleware
```

> Note: `server.js` currently defines its own inline `LocalStrategy` and uses plain in-memory arrays (`users`, `hospitals`) instead of a database. `passport.js` shows a more production-ready version using `bcrypt` password hashing and a Mongoose `User` model — wire this in if you want persistent storage.

## Installation

```bash
npm install express passport passport-local bcrypt
```

## Running the Server

```bash
node server.js
```

The server starts on **port 4000**.

## API Endpoints

| Method | Endpoint         | Auth Required | Description                  |
|--------|------------------|:--------------:|-------------------------------|
| POST   | `/register`      | No             | Register a new user          |
| GET    | `/hospitals`     | No             | List all hospitals           |
| GET    | `/hospitals/:id` | No             | Get a single hospital by ID  |
| POST   | `/hospitals`     | Yes            | Create a new hospital        |
| PUT    | `/hospitals/:id` | Yes            | Update a hospital            |
| DELETE | `/hospitals/:id` | Yes            | Delete a hospital            |

### Auth

Protected routes use `passport.authenticate('local', { session: false })`. Send credentials via the request as expected by `passport-local` (`username` and `password` fields).

### Example: Register a user

```bash
curl -X POST http://localhost:4000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","username":"jane","email":"jane@example.com","password":"secret"}'
```

### Example: Create a hospital

```bash
curl -X POST http://localhost:4000/hospitals \
  -H "Content-Type: application/json" \
  -d '{"username":"jane","password":"secret","name":"City Hospital","location":"Mumbai"}'
```

## Known Issues / TODO

- `PUT /hospitals/:id` references an undefined `college` variable instead of `hospital` — needs a fix.
- Passwords in `server.js` are stored and compared in plain text; switch to `bcrypt` (as shown in `passport.js`) before using this in production.
- No database persistence in `server.js` — data resets on restart.
- No input validation on `/register` or hospital routes.

## License

MIT
