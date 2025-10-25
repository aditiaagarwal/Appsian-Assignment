# Project Manager - Full Stack Application

A comprehensive project management system built with .NET 8 Web API and React TypeScript frontend, featuring user authentication, project management, and task tracking.

## Features

### Backend (.NET 8 Web API)
- **Authentication**: JWT-based user registration and login
- **Projects**: CRUD operations for project management
- **Tasks**: Task management within projects
- **Database**: SQLite with Entity Framework Core
- **Security**: JWT authentication with proper authorization
- **Validation**: DataAnnotations for input validation

### Frontend (React + TypeScript)
- **Authentication**: Login/Register pages with form validation
- **Dashboard**: Project overview with task statistics
- **Project Details**: Task management with CRUD operations
- **Responsive Design**: Modern UI with Tailwind CSS
- **State Management**: React Context for authentication
- **Routing**: React Router for navigation

## Project Structure

```
├── ProjectManager.API/          # Backend API
│   ├── Controllers/             # API Controllers
│   ├── Models/                  # Data Models and DTOs
│   ├── Services/               # Business Logic
│   ├── Data/                   # Database Context
│   └── Program.cs              # Application Entry Point
├── project-manager-frontend/    # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable Components
│   │   ├── contexts/           # React Contexts
│   │   ├── pages/              # Page Components
│   │   ├── services/           # API Services
│   │   └── types/              # TypeScript Types
│   └── public/                 # Static Assets
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- .NET 8 SDK
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd ProjectManager.API
   ```

2. Restore packages:
   ```bash
   dotnet restore
   ```

3. Run the application:
   ```bash
   dotnet run
   ```

The API will be available at `https://localhost:7000` (or the port shown in the console).

**Note**: The database will be automatically created on first run.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd project-manager-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The React app will be available at `http://localhost:3000`.

### First Time Setup
1. Start the backend first
2. Start the frontend
3. Register a new account
4. Create your first project

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Projects
- `GET /api/projects` - Get user's projects
- `POST /api/projects` - Create new project
- `GET /api/projects/{id}` - Get project details
- `DELETE /api/projects/{id}` - Delete project

### Tasks
- `POST /api/tasks/projects/{projectId}/tasks` - Create task
- `PUT /api/tasks/{taskId}` - Update task
- `DELETE /api/tasks/{taskId}` - Delete task

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Create Projects**: Add new projects with titles and descriptions
3. **Manage Tasks**: Add, edit, and delete tasks within projects
4. **Track Progress**: Mark tasks as completed and view progress statistics

## Technologies Used

### Backend
- .NET 8
- Entity Framework Core
- SQLite
- JWT Authentication
- ASP.NET Core Web API

### Frontend
- React 18
- TypeScript
- React Router
- Axios
- Tailwind CSS
- React Context API

## Security Features

- JWT token-based authentication
- Password hashing with SHA256
- CORS configuration for frontend integration
- Input validation and sanitization
- Protected routes and API endpoints

## Database Schema

- **Users**: User accounts with authentication
- **Projects**: User-owned projects with metadata
- **Tasks**: Project tasks with completion status and due dates

All relationships are properly configured with foreign keys and cascade delete operations.

## Development Notes

- The application uses SQLite for easy setup and development
- JWT tokens are configured for 7-day expiration
- CORS is configured to allow the React development server
- All API endpoints require authentication except login/register
- Form validation is implemented on both frontend and backend
