# AI-Powered Personal Interview Assistant

An AI-powered interview preparation platform with a React frontend and an Express backend. It supports mock interviews, AI-generated questions, answer evaluation, analytics, and user authentication.

## Features

- AI-generated interview questions
- AI-powered answer evaluation
- Personalized interview sessions
- Performance analytics dashboard
- Category-wise score analysis
- Skill radar visualization
- Monthly progress tracking
- JWT cookie authentication
- Protected routes
- Redis caching

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack React Query
- Axios
- React Hook Form
- Zod
- Framer Motion
- Recharts

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- Redis
- JWT Authentication
- Cookie Parser
- Express Rate Limit
- CORS
- Groq API

## Project Structure

```text
AI_PLATFORM/
├── Client/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
├── Server/
│   ├── api/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── databases/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── prompts/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── main.ts
│   ├── .env.example
│   ├── package.json
│   └── README.md
└── README.md
```

## Pages

### Public

- Landing page
- Login
- Register
- Forgot password
- Reset password

### Protected

- Dashboard
- Interview list
- Create interview
- Interview details
- Interview session
- AI feedback
- Analytics
- Profile
- Settings

## API Base URL

The frontend talks to the backend through this base URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## API Overview

All backend routes are mounted under `/api/v1`.

### Authentication

| Method | Endpoint |
| ------ | -------- |
| POST | `/api/v1/users/register` |
| POST | `/api/v1/users/login` |
| POST | `/api/v1/users/logout` |
| GET | `/api/v1/users/me` |
| PUT | `/api/v1/users/me` |

### Interview

| Method | Endpoint |
| ------ | -------- |
| POST | `/api/v1/interview` |
| GET | `/api/v1/interview` |
| GET | `/api/v1/interview/:id` |
| DELETE | `/api/v1/interview/:id` |
| PUT | `/api/v1/interview/:interviewId/complete` |
| POST | `/api/v1/interview/generate/:interviewId` |
| GET | `/api/v1/interview/interview/:interviewId` |
| GET | `/api/v1/interview/:id/feedback` |

### Questions

| Method | Endpoint |
| ------ | -------- |
| GET | `/api/v1/question/:questionId` |
| POST | `/api/v1/question/:questionId/answer` |
| DELETE | `/api/v1/question/:questionId` |

### Analytics

| Method | Endpoint |
| ------ | -------- |
| GET | `/api/v1/analytics/dashboard` |

### Health

| Method | Endpoint |
| ------ | -------- |
| GET | `/api/v1/health/health` |
| GET | `/api/v1/health/test-ai` |

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Lakshya-jangid-08/AI-Powered-Personal-Interview-Assistant.git
cd AI-Powered-Personal-Interview-Assistant
```

### 2. Start the frontend

```bash
cd Client
npm install
```

Create `Client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Run the app:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

### 3. Start the backend

```bash
cd Server
npm install
```

Create `Server/.env`:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRES_IN=7d
GROQ_API_KEY=
REDIS_URL=
NODE_ENV=
BCRYPT_SALT_ROUNDS=
```

Run the server:

```bash
npm run dev
```

The backend runs at `http://localhost:5000` and exposes the API under `/api/v1`.

## Available Scripts

### Client

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

### Server

```bash
npm run dev
npm run build
npm run start
```

## Deployment

### Frontend

The frontend can be deployed to Vercel or Netlify.

### Backend

The backend is ready for Vercel deployment through `Server/api/index.ts`.

Required environment variables:

```env
MONGODB_URI
JWT_SECRET
JWT_EXPIRES_IN
GROQ_API_KEY
REDIS_URL
FRONTEND_URL
```

## License

This project is intended for educational and portfolio purposes.