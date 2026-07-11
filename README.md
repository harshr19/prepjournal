# PrepJournal

PrepJournal is a personal interview preparation journal I built to keep track of my interview experiences in one place.

While preparing for placements, interview notes usually end up scattered across Notion pages, Google Docs, or random notes. PrepJournal is my attempt to solve that problem. It lets you save the company and role you interviewed for, break the interview down round by round, record the questions you were asked, and write down how you answered them.

The idea is simple: after an interview, document the experience while it is still fresh and use those notes to prepare better for the next one.

PrepJournal is built using the MERN stack with a structured frontend and backend.

---

## Features

* User registration and login using JWT authentication
* Password hashing with bcrypt
* Dashboard showing interview stats and recent experiences
* Add, view, edit, and delete interview entries
* Store multiple rounds for each interview
* Add multiple questions and answers inside each round
* Search interviews by company, role, or question topic
* Filter interviews based on difficulty and result
* View basic account details from the profile page
* Loading skeletons, toast notifications, empty states, and confirmation dialogs
* Responsive UI for desktop, tablet, and mobile

---

## Tech Stack

### Frontend

* React with Vite
* React Router DOM
* Tailwind CSS
* Axios
* Lucide Icons

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JSON Web Tokens (JWT)
* bcrypt

---

## Project Structure

The project is divided into separate `frontend` and `backend` folders.

```
prepjournal/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Authentication and interview logic
│   ├── middleware/      # Auth, validation, and error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── seed/            # Sample data seed script
│   ├── utils/           # Common utility functions
│   ├── validators/      # Request validation rules
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
│
└── frontend/
    └── src/
        ├── components/  # Reusable UI components
        ├── context/     # Authentication context
        ├── hooks/       # Custom React hooks
        ├── layouts/     # Application layouts
        ├── pages/       # Main application pages
        ├── services/    # Axios and API services
        └── utils/       # Constants and helper functions
```

The `Interview` model contains embedded rounds, and each round can contain multiple questions. This keeps the complete interview experience together in a single document.

---

## Running the Project Locally

### Prerequisites

Before starting, make sure you have:

* Node.js 18 or above
* npm
* A MongoDB Atlas account or a local MongoDB instance

### Backend Setup

Navigate to the backend folder and install the dependencies:

```
cd backend
npm install
```

Create your environment file:

```
cp .env.example .env
```

Add your MongoDB connection string and JWT secret to the `.env` file.

Start the backend server:

```
npm run dev
```

The backend API should now be running on:

`http://localhost:5000`

### Frontend Setup

Open another terminal and navigate to the frontend folder:

```
cd frontend
npm install
```

Create the frontend environment file:

```
cp .env.example .env
```

By default, `VITE_API_URL` points to:

`http://localhost:5000/api`

Start the development server:

```
npm run dev
```

The frontend should be available on:

`http://localhost:5173`

---

## Environment Variables

### Backend

Create a `.env` file inside the `backend` folder.

| Variable         | Description                       |
| ---------------- | --------------------------------- |
| `PORT`           | Port used by the backend server   |
| `NODE_ENV`       | Application environment           |
| `MONGO_URI`      | MongoDB connection string         |
| `JWT_SECRET`     | Secret used to sign JWT tokens    |
| `JWT_EXPIRES_IN` | JWT expiry duration, such as `7d` |
| `CLIENT_URL`     | Frontend URL used for CORS        |

### Frontend

Create a `.env` file inside the `frontend` folder.

| Variable       | Description                 |
| -------------- | --------------------------- |
| `VITE_API_URL` | Base URL of the backend API |

---

## Sample Data

The project includes a seed script that adds a few sample users and interview experiences. I added this mainly to make testing and exploring the application easier.

Run:

```
cd backend
npm run seed
```

The following demo accounts will be created:

| Name     | Email                      |
| -------- | -------------------------- |
| Harsh    | `harsh@prepjournal.dev`    |
| Kanishka | `kanishka@prepjournal.dev` |
| Arjun    | `arjun@prepjournal.dev`    |

The password for all demo accounts is:

`password123`

The seed script clears previously seeded data before inserting it again, so it can be run multiple times during development.

---

## API Overview

API responses use a common response format.

### Successful Response

```json
{
  "success": true,
  "message": "Description of what happened",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Description of the error",
  "errors": []
}
```

### Authentication Routes

| Method | Endpoint             | Description                      | Authentication |
| ------ | -------------------- | -------------------------------- | -------------- |
| POST   | `/api/auth/register` | Register a new user              | No             |
| POST   | `/api/auth/login`    | Login and receive a JWT          | No             |
| GET    | `/api/auth/me`       | Get the currently logged-in user | Yes            |

Example registration request:

```json
{
  "name": "Harsh",
  "email": "harsh@example.com",
  "password": "password123"
}
```

Example login request:

```json
{
  "email": "harsh@example.com",
  "password": "password123"
}
```

### Interview Routes

All interview routes are protected and require a JWT in the authorization header:

```
Authorization: Bearer <token>
```

| Method | Endpoint                 | Description                                        |
| ------ | ------------------------ | -------------------------------------------------- |
| GET    | `/api/interviews`        | Get the user's interviews and dashboard statistics |
| GET    | `/api/interviews/search` | Search interviews using the `q` query parameter    |
| GET    | `/api/interviews/:id`    | Get a specific interview                           |
| POST   | `/api/interviews`        | Add a new interview                                |
| PUT    | `/api/interviews/:id`    | Update an interview                                |
| DELETE | `/api/interviews/:id`    | Delete an interview                                |

The interview list can also be filtered using `difficulty` and `result` query parameters.

### Example Interview Request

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
          "notes": "Things I would improve in my answer"
        }
      ]
    }
  ]
}
```

Supported difficulty values:

`Easy`, `Medium`, `Hard`

Supported interview results:

`Offer`, `Rejected`, `In Progress`, `No Response`

Supported round types:

`Online Assessment`, `Technical`, `HR`, `System Design`, `Behavioral`

---

## Deployment

### Backend

The backend can be deployed on Render.

1. Push the project to a Git repository.
2. Create a new Web Service on Render.
3. Select the backend directory as the root directory.
4. Use `npm install` as the build command.
5. Use `npm start` as the start command.
6. Add the required backend environment variables.
7. Set `CLIENT_URL` to the deployed frontend URL.

### Frontend

The frontend can be deployed on Vercel.

1. Import the repository into Vercel.
2. Select the frontend directory.
3. Use Vite as the framework preset.
4. Add the `VITE_API_URL` environment variable.
5. Point it to the deployed backend API.
6. Deploy the application.

For example:

`https://your-api.onrender.com/api`

### Database

The application uses MongoDB Atlas.

Create a MongoDB cluster, configure a database user and network access, and add the generated connection string to `MONGO_URI`.

---

## Screenshots

I plan to add screenshots once the deployed version is finalized.

The main screens I want to include are:

* Login and registration
* Dashboard
* Interview list
* Add interview form
* Interview details

---

## Future Improvements

There are a few features I intentionally left for future versions of the project:

* Pagination for larger interview collections
* Tags and preparation categories
* Calendar-based interview timeline
* Export interview notes as PDF
* Dark mode
* Password reset through email
* Topic-based analytics to identify weak preparation areas

These additions would make PrepJournal more useful as a long-term interview preparation and revision tool.

---

## Why I Built PrepJournal

Interview preparation is usually focused on solving more questions, but reviewing past interview experiences can be equally useful.

I wanted a simple place where I could document what happened in an interview, what questions I struggled with, and what I could improve before the next opportunity.

PrepJournal started from that idea: **keep a record, review your mistakes, and prepare better for the next interview.**
