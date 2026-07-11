# PrepJournal

PrepJournal is a personal interview preparation journal. It gives you one place to record every interview you go through: the company, the role, each round, the questions you were asked, and how you answered them. The goal is to replace scattered notes in Notion, Google Docs, or paper with a single, organized, searchable journal.

This is a full MERN stack application (MongoDB, Express, React, Node.js) built with a clean, production-style structure.

---

## Table of Contents

1. Features
2. Tech Stack
3. Folder Structure
4. Getting Started
5. Environment Variables
6. Seeding Sample Data
7. API Documentation
8. Deployment
9. Screenshots
10. Future Improvements

---

## 1. Features

- Secure authentication with JWT and hashed passwords
- Dashboard with summary statistics and recent interviews
- Full create, read, update, and delete flow for interview experiences
- Interviews can contain multiple rounds, and each round can contain multiple questions
- Instant search across company, role, and topic
- Filtering by difficulty and result
- Profile page with account details
- Loading skeletons, toast notifications, empty states, and delete confirmation dialogs
- Responsive layout that works on mobile, tablet, and desktop

---

## 2. Tech Stack

**Frontend:** React (Vite), React Router DOM, Tailwind CSS, Axios, React Hook Form, React Hot Toast, Lucide Icons

**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcrypt

---

## 3. Folder Structure

```
prepjournal/
├── backend/
│   ├── config/          Database connection setup
│   ├── controllers/     Request handlers for auth and interviews
│   ├── middleware/      Auth guard, validation, error handling
│   ├── models/          Mongoose schemas (User, Interview with embedded Round and Question)
│   ├── routes/          Express route definitions
│   ├── seed/            Script to populate sample data
│   ├── utils/           Shared helpers (ApiResponse, ApiError, asyncHandler, token generator)
│   ├── validators/      express-validator rule sets
│   ├── app.js           Express app configuration
│   └── server.js        Entry point, connects to the database and starts the server
│
└── frontend/
    └── src/
        ├── components/  Reusable UI building blocks
        ├── context/     Authentication context
        ├── hooks/       Custom hooks
        ├── layouts/     Page shells (auth layout, dashboard layout)
        ├── pages/       Route-level screens
        ├── services/    Axios instance and API calls
        └── utils/       Constants and formatting helpers
```

---

## 4. Getting Started

### Prerequisites

- Node.js 18 or higher
- A MongoDB Atlas account (or a local MongoDB instance)
- npm

### Backend Setup

```
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in your MongoDB connection string and a JWT secret. Then start the server:

```
npm run dev
```

The API will run at `http://localhost:5000`.

### Frontend Setup

```
cd frontend
npm install
cp .env.example .env
```

The default `VITE_API_URL` points to `http://localhost:5000/api`, which matches the backend above. Start the frontend:

```
npm run dev
```

The app will run at `http://localhost:5173`.

---

## 5. Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `PORT` | Port the API server runs on |
| `NODE_ENV` | `development` or `production` |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key used to sign JWT tokens |
| `JWT_EXPIRES_IN` | Token expiry, for example `7d` |
| `CLIENT_URL` | URL of the frontend, used for CORS |

### Frontend (`frontend/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API |

---

## 6. Seeding Sample Data

A seed script creates three sample users, each with a few interview experiences already filled in, so you can explore the app right away.

```
cd backend
npm run seed
```

This creates the following accounts, all using the password `password123`:

- Harsh — `harsh@prepjournal.dev`
- Kanishka — `kanishka@prepjournal.dev`
- Arjun — `arjun@prepjournal.dev`

Running the seed script again will clear out the previously seeded data before re-creating it, so it is safe to run more than once during development.

---

## 7. API Documentation

All responses follow a consistent shape:

```json
{
  "success": true,
  "message": "Description of what happened",
  "data": {}
}
```

Error responses look like this:

```json
{
  "success": false,
  "message": "Description of the error",
  "errors": []
}
```

### Authentication

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Create a new account | No |
| POST | `/api/auth/login` | Log in and receive a token | No |
| GET | `/api/auth/me` | Get the current logged in user | Yes |

**Register request body**
```json
{ "name": "Harsh", "email": "harsh@example.com", "password": "password123" }
```

**Login request body**
```json
{ "email": "harsh@example.com", "password": "password123" }
```

### Interviews

All interview routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/interviews` | List all interviews for the logged in user, with optional `difficulty` and `result` query filters, plus dashboard statistics |
| GET | `/api/interviews/search` | Search interviews by company, role, or topic using the `q` query parameter |
| GET | `/api/interviews/:id` | Get a single interview by id |
| POST | `/api/interviews` | Create a new interview |
| PUT | `/api/interviews/:id` | Update an existing interview |
| DELETE | `/api/interviews/:id` | Delete an interview |

**Create or update request body**
```json
{
  "company": "Google",
  "role": "Software Engineer",
  "interviewDate": "2026-01-20",
  "difficulty": "Medium",
  "result": "Offer",
  "notes": "Overall notes about the interview",
  "rounds": [
    {
      "roundType": "Technical",
      "difficulty": "Hard",
      "notes": "Notes about this round",
      "questions": [
        {
          "question": "Explain how a hash map works",
          "myAnswer": "My answer to the question",
          "topic": "Data Structures",
          "difficulty": "Medium",
          "notes": "Anything I would do differently next time"
        }
      ]
    }
  ]
}
```

Valid values:
- `difficulty`: `Easy`, `Medium`, `Hard`
- `result`: `Offer`, `Rejected`, `In Progress`, `No Response`
- `roundType`: `Online Assessment`, `Technical`, `HR`, `System Design`, `Behavioral`

---

## 8. Deployment

### Backend on Render

1. Push the `backend` folder to a Git repository.
2. Create a new Web Service on Render and point it to the repository.
3. Set the build command to `npm install` and the start command to `npm start`.
4. Add the environment variables listed above under Render's Environment settings.
5. Set `CLIENT_URL` to your deployed frontend URL once it is available.

### Frontend on Vercel

1. Push the `frontend` folder to a Git repository.
2. Import the project into Vercel.
3. Set the framework preset to Vite.
4. Add `VITE_API_URL` as an environment variable, pointing to your deployed Render backend, for example `https://your-api.onrender.com/api`.
5. Deploy.

### MongoDB Atlas

1. Create a free cluster on MongoDB Atlas.
2. Create a database user and allow network access from your Render service (or allow access from anywhere during development).
3. Copy the connection string into the backend's `MONGO_URI` variable.

---

## 9. Screenshots

Screenshots are not included in this repository. Once the application is deployed, add screenshots of the login page, dashboard, interview list, and interview detail view here to give reviewers a quick visual overview.

---

## 10. Future Improvements

- Add pagination for users with a large number of interviews
- Add tags or categories to group interviews by preparation track
- Add a calendar view to visualize interview timelines
- Allow exporting a single interview or the full journal as a PDF
- Add dark mode
- Add password reset via email
- Add analytics on question topics to highlight areas that need more practice
