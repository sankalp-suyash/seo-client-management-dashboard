# SEO Client Management Dashboard

A full-stack MERN application designed to help SEO agencies
manage clients, track keyword rankings, and organize SEO tasks
through a centralized dashboard.

## Features

### Client Management
- Add, view, update and delete clients.
- Manage client names, company details, websites and emails.
- Search clients.

### Keyword Management
- Add, view, update and delete SEO keywords.
- Associate keywords with specific clients.
- Manually update Google keyword rankings.
- Search keywords.

### SEO Task Management
- Create, view, edit and delete SEO tasks.
- Associate tasks with clients.
- Manage task statuses: Pending, In Progress and Completed.

### Dashboard
- Total clients, keywords and tasks.
- Completed, pending and in-progress task counts.
- Dynamic task completion percentage.

### Additional Features
- Responsive user interface.
- Reusable React components.
- Client-side and server-side validation.
- Centralized error handling.
- Loading and success states.
- Delete confirmation.
- Cascade deletion of associated keywords and tasks.

## Technology Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React.js, Vite, Bootstrap |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API Integration | Axios, REST API |
| Routing | React Router |
| Version Control | Git, GitHub |

## Application Architecture

```text
React Frontend
      |
   Axios
      |
Express REST API
      |
 Controllers
      |
Mongoose Models
      |
MongoDB Atlas
```

## Project Structure

```text
seo-client-management-dashboard/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js (version compatible with the project's Vite version)
- npm
- MongoDB Atlas account or MongoDB instance
- Git

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/clients | Fetch all clients |
| GET | /api/clients/:id | Fetch a client |
| POST | /api/clients | Create a client |
| PUT | /api/clients/:id | Update a client |
| DELETE | /api/clients/:id | Delete a client |
| GET | /api/keywords | Fetch all keywords |
| GET | /api/keywords/:id | Fetch a keyword |
| POST | /api/keywords | Create a keyword |
| PUT | /api/keywords/:id | Update a keyword |
| DELETE | /api/keywords/:id | Delete a keyword |
| GET | /api/tasks | Fetch all tasks |
| GET | /api/tasks/:id | Fetch a task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/dashboard/stats | Dashboard statistics |
| GET | /api/health | API health check |

## Database Relationships

- One client can have multiple keywords.
- One client can have multiple SEO tasks.
- Keywords and tasks reference clients using MongoDB ObjectIds.

## Build and Code Quality

```bash
cd frontend
npm run lint
npm run build
```

## Author

Sankalp Suyash

GitHub: https://github.com/sankalp-suyash