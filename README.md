# fitlog-project

**Live app:** https://fitlog-project-2rb8.onrender.com
 
FitLog is a full-stack workout tracker. The user log in with GitHub, record their workouts, edit or delete them, and see a 7-day summary of their activity along with a weather-based tip for exercising outdoors.
 
**Target users:** students and casual gym-goers who want a simple place to log workouts.
 
 
---
 
## Features
 
- Log in and log out with GitHub (Passport + sessions)
- Create, view, edit, and delete workouts (full CRUD)
- Filter workouts by type (run, lift, yoga, and so on)
- 7-day chart and total minutes on the dashboard
- Weather card powered by the Open-Meteo API, with a suggestion for indoor or outdoor exercise
- Responsive layout with semantic HTML, labeled form fields, and visible keyboard focus
 
## Tech stack
 
| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router |
| Backend | Node.js, Express |
| Database | PostgreSQL (hosted on Neon) |
| Authentication | Passport (GitHub OAuth) with `express-session` |
| External API | Open-Meteo (weather and geocoding, no API key) |
| Deployment | Render (one web service serves the API and the built React app) |
 
## Project structure
 
```
server/
├── package.json
└── src/
    ├── server.js          starts the app
    ├── app.js             middleware, sessions, routes
    ├── db.js              Postgres connection pool
    ├── initDb.js          creates the tables on startup
    ├── passport.js        GitHub login strategy
    ├── routes/            URL mapping
    ├── controllers/       request logic and validation
    ├── models/            SQL queries
    └── middleware/        auth check and error handling
 
client/
├── index.html
├── vite.config.js
└── src/
    ├── main.jsx, App.jsx
    ├── api.js             fetch helpers
    ├── components/        Header, WeekStrip, WeatherCard
    └── pages/             LoginPage, Dashboard, WorkoutForm
```
 
## API routes
 
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/auth/github` | Start GitHub login |
| GET | `/api/auth/github/callback` | GitHub sends the user back here |
| GET | `/api/auth/me` | Get the logged-in user |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/workouts` | List my workouts (optional `?type=`) |
| GET | `/api/workouts/:id` | Get one workout |
| POST | `/api/workouts` | Create a workout |
| PUT | `/api/workouts/:id` | Update a workout |
| DELETE | `/api/workouts/:id` | Delete a workout |
 
Workout routes require login and only ever return or change the logged-in user's own rows. Status codes used: 200, 201, 204, 400 (validation), 401 (not logged in), 404 (not found), 500.
 
## Database schema
 
```sql
users (id SERIAL PRIMARY KEY, github_id TEXT UNIQUE NOT NULL, username TEXT NOT NULL, avatar_url TEXT)
 
workouts (id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL, title TEXT NOT NULL, type TEXT NOT NULL,
          duration_min INTEGER NOT NULL, notes TEXT, workout_date DATE NOT NULL)
```
 
The server creates both tables automatically on startup if they don't exist.
 
---
 
## Setup instructions
 
### Prerequisites
- Node.js 20.11 or newer
- A free [Neon](https://neon.tech) Postgres database
- A GitHub account (to register an OAuth app)
 
### 1. Clone the repo
```
git clone <your-repo-url>
cd <repo-folder>
```
 
### 2. Create a GitHub OAuth app
GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
 
- Homepage URL: `http://localhost:5173`
- Authorization callback URL: `http://localhost:3000/api/auth/github/callback`
 
Copy the Client ID and generate a Client secret.
 
### 3. Configure the server
Inside `server/`, create a file named `.env`:
 
```
DATABASE_URL=your Neon connection string
GITHUB_CLIENT_ID=your client id
GITHUB_CLIENT_SECRET=your client secret
SESSION_SECRET=any long random string
GITHUB_CALLBACK_URL=http://localhost:3000/api/auth/github/callback
CLIENT_URL=http://localhost:5173
```
 
### 4. Run the server
```
cd server
npm install
npm run dev
```
You should see `FitLog API running on port 3000`. Check `http://localhost:3000/api/health`.
 
### 5. Run the client
In a second terminal:
```
cd client
npm install
npm run dev
```
Open `http://localhost:5173` and log in with GitHub.
 
### Deploying on Render
1. Create a **Web Service** from the repo (leave Root Directory blank).
2. Build command: `cd client && npm install --include=dev && npm run build && cd ../server && npm install`
3. Start command: `cd server && npm start`
4. Register a second GitHub OAuth app for production, with the Render URL as the homepage and `https://YOUR-RENDER-URL/api/auth/github/callback` as the callback URL.
5. Set these environment variables on Render: `NODE_ENV=production`, `NODE_VERSION=22`, `DATABASE_URL`, `SESSION_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_CALLBACK_URL`. Do not set `CLIENT_URL` in production.

# Reflection
 
## Design choices
 
I used React for the frontend because the dashboard, forms, and weather card each update as data changes. The Express backend is split into routes, controllers, and models, with PostgreSQL holding two small tables (users and workouts) and every workout query filtered by the logged-in user. I used GitHub OAuth through Passport so I never store passwords, and deployed everything as one Render service so the API and frontend share one origin.
 
## Challenges
 
- **GitHub login:** the callback URL must match exactly, and localhost and production need different values, so I registered two OAuth apps.
- **Ports and cookies:** React (5173) and Express (3000) are different origins in development, so I added CORS headers and sent the session cookie with each request. In production this isn't needed because both share one origin.
- **Deployment errors:** a file named `DashBoard.jsx` on GitHub worked on Windows but failed on Render's Linux because of the capital letter. My `DATABASE_URL` also failed because I pasted the variable name into the value. Reading the logs closely fixed both.
 
## Learning outcomes
 
I learned how a request travels through the whole stack (React, route, controller, model, SQL, and back as JSON), how sessions keep a user logged in, and how to use GET, POST, PUT, and DELETE with proper status codes. I also learned that deployment is its own skill: environment variables, build and start commands, and file-name case all matter.
 
## Future work
 
- Store sessions in Postgres so logins survive restarts
- Add a foreign key from `workouts.user_id` to `users.id`
- Workout streaks, weekly goals, and charts by type
- Save each user's default city
- Add automated tests and a fuller accessibility pass