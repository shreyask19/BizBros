# CredX Backend

Node.js/Express backend with PostgreSQL database and JWT authentication.

## Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/       # Route controllers
│   ├── db/              # Database migration and schema
│   ├── middleware/      # Express middlewares
│   ├── routes/          # API route definitions
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   └── server.ts        # Server entry point
...
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Setup environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database credentials.

3. **Run database migrations:**
   ```bash
   npm run migrate
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Features

- JWT Authentication & Authorization
- Role-based access (student, teacher, admin)
- RESTful API endpoints
- Database migrations
- Error handling & logging
- CORS & security middleware
- TypeScript

## Available Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run dev` - Run development server with hot reload
- `npm start` - Start production server
- `npm run migrate` - Run database migrations

## API Documentation

### Health Check
- `GET /health` - Check API status

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get project details
- `POST /api/projects` - Create project (teacher only)

### Submissions
- `GET /api/submissions/me` - Get student submissions
- `POST /api/submissions` - Create submission (student only)
- `POST /api/submissions/:id/submit` - Submit project (student only)

## Database Schema

- users (id, email, password_hash, first_name, last_name, role)
- projects (id, title, subject, description, teacher_id, due_date)
- submissions (id, student_id, project_id, status, submission_date)
- video_submissions (id, submission_id, video_path, upload_status)

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
- `DB_HOST` - Database host
- `DB_PORT` - Database port
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - JWT secret key
- `JWT_EXPIRES_IN` - JWT expiration time (default: 7d)