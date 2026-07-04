# EduBridge – NGO Website (MERN Stack)

A complete, simple MERN stack website for a fictional education-focused NGO, **EduBridge**.
Built to demonstrate idea, creativity, and structure over pixel-perfect polish.

## Project Structure

```
edubridge-ngo/
├── backend/                 # Express + MongoDB API
│   ├── models/
│   │   └── Contact.js       # Mongoose schema for contact form submissions
│   ├── routes/
│   │   └── contactRoutes.js # POST/GET /api/contact
│   ├── server.js            # App entry point
│   ├── package.json
│   ├── .env                 # Local environment variables (already filled in)
│   ├── .env.example
│   └── .gitignore
│
├── frontend/                 # React app (Create React App)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── pages/
│   │   │   ├── Home.js       # Homepage
│   │   │   ├── About.js      # About Us
│   │   │   ├── Services.js   # Programs / Services
│   │   │   ├── Team.js       # Additional section: Meet the Team
│   │   │   └── Contact.js    # Contact page (form → backend API)
│   │   ├── api.js            # fetch() helper for talking to the backend
│   │   ├── App.js            # Routes + layout
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── .env                  # Local environment variables (already filled in)
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## Pages / Sections

| Page      | Route       | Purpose                                             |
|-----------|-------------|------------------------------------------------------|
| Homepage  | `/`         | Hero, impact stats, mission preview, call to action  |
| About Us  | `/about`    | Story, mission & vision, core values                 |
| Services  | `/services` | Six education programs offered by the NGO            |
| Our Team  | `/team`     | Additional section — meet the people behind the org  |
| Contact   | `/contact`  | Contact form that saves messages to MongoDB          |

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally, or a MongoDB Atlas connection string

## How to Run

### 1. Backend (Express + MongoDB)

```bash
cd backend
npm install
npm run dev
```

The API will start on **http://localhost:5000**.
`.env` is already set up with:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/edubridge
```
Update `MONGO_URI` if you're using MongoDB Atlas instead of a local database.

### 2. Frontend (React)

Open a **second terminal**:

```bash
cd frontend
npm install
npm start
```

The website will open on **http://localhost:3000**.
`.env` is already set up with:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Try it out

- Browse Home → About → Services → Team → Contact using the navbar.
- Fill out the Contact form — it POSTs to `http://localhost:5000/api/contact`
  and saves the message in your MongoDB `edubridge` database, collection `contacts`.
- Visit `http://localhost:5000/api/contact` directly (GET) to see all saved messages.

## Notes

- Code is intentionally kept simple and heavily commented, prioritizing readability
  over advanced patterns (no Redux/Context, no CSS frameworks — just plain CSS).
- This is a starter/demo project. For production you'd add things like input
  validation middleware, rate limiting on the contact route, and authentication
  for the GET `/api/contact` admin endpoint.
