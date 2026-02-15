# Event Management API

A Node.js + Express + MongoDB backend for user authentication, event discovery, and event registration.

## Tech Stack

- Node.js
- Express
- MongoDB Atlas (via Mongoose)
- JWT authentication
- bcrypt password hashing

## Project Structure

```txt
.
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── eventController.js
│   └── registrationController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── event-model.js
│   ├── registration-model.js
│   └── user-model.js
├── routes/
│   ├── authRoutes.js
│   ├── eventRoutes.js
│   └── registrationRoutes.js
├── script/
│   └── seed.js
├── data.json
├── server.js
└── package.json
```

## Prerequisites

- Node.js 18+
- npm
- MongoDB Atlas database

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```env
PORT=8000
DB_USER=your_db_username
DB_PASSWORD=your_db_password
DB_HOST=your_cluster_host
DB_NAME=your_database_name
JWT_SECRET=your_jwt_secret
```

> `DB_HOST` should look like: `cluster0.xxxxx.mongodb.net`

3. Start development server:

```bash
npm run dev
```

Server base URL:

```txt
http://localhost:8000
```

## Available Scripts

- `npm run dev` - Start server with nodemon
- `npm start` - Start server with node
- `npm run seed` - Seed events from `data.json`

## API Endpoints

Base path: `/api`

### Auth

#### `POST /api/auth/signup`

Create a new user.

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

#### `POST /api/auth/login`

Authenticate user and return JWT token.

Request body:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

---

### Events

#### `GET /api/events`

Get paginated events with optional filters.

Query params:

- `search` (string, optional): search by event name (case-insensitive)
- `category` (string, optional)
- `location` (string, optional)
- `page` (number, optional, default `1`)
- `limit` (number, optional, default `5`)

Example:

```http
GET /api/events?search=tech&category=Conference&page=1&limit=5
```

#### `GET /api/events/:id`

Get event details by event id plus available seats.

---

### Registration (Protected)

All registration endpoints require:

```http
Authorization: Bearer <token>
```

#### `POST /api/registration`

Register logged-in user for an event.

Request body:

```json
{
  "eventId": "<event_object_id>"
}
```

Behavior:

- Fails if event does not exist
- Fails if event capacity is already reached
- Fails if the user already registered
- Creates registration on success

#### `GET /api/registration`

Get all events registered by the logged-in user.

## Data Model Notes

- `User.email` is unique.
- `Registration` has a unique compound index on `{ userId, eventId }` to prevent duplicate registrations.
- `Event` includes fields: `name`, `organizer`, `location`, `date`, `description`, `capacity`, `category`.

## Seed Data

Run:

```bash
npm run seed
```

This reads `data.json` and inserts events that are not already present by `name`.

## Health Check

```http
GET /
```

Response:

```txt
Event Management!!!
```

## Common Issues

- **MongoDB connection failed**
  - Recheck `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_NAME` in `.env`
  - Ensure your Atlas IP whitelist allows your current machine

- **401 Not Authorized / Token failed**
  - Ensure request header format is exactly:
    - `Authorization: Bearer <token>`
  - Ensure `JWT_SECRET` matches the value used during login

## License

ISC
