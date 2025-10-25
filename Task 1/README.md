# Task Manager Application

A full-stack task management application built with C# .NET 8 Web API backend and React TypeScript frontend.

## Features

- ✅ Display all tasks in a list
- ✅ Add new tasks with description
- ✅ Toggle task completion status
- ✅ Delete tasks
- ✅ Real-time updates
- ✅ Responsive Bootstrap UI

## Project Structure

```
Task 1/
├── TaskManagerAPI/          # .NET 8 Web API Backend
│   ├── Controllers/
│   ├── Models/
│   ├── Services/
│   └── Program.cs
└── task-manager-frontend/   # React TypeScript Frontend
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── types/
    │   └── App.tsx
    └── package.json
```

## Prerequisites

- .NET 8 SDK
- Node.js (v16 or higher)
- npm or yarn

## 🚀 Quick Start

### Prerequisites
- .NET 8 SDK
- Node.js (v16 or higher)
- npm or yarn

### Option 1: Automated Setup (Windows)
Run the provided batch file:
```bash
start-task-manager.bat
```

### Option 2: Manual Setup

#### Backend (API)

1. Navigate to the backend directory:
   ```bash
   cd TaskManagerAPI
   ```

2. Restore packages and run:
   ```bash
   dotnet restore
   dotnet run
   ```

   The API will be available at:
   - HTTPS: `https://localhost:7000`
   - HTTP: `http://localhost:5000`
   - Swagger UI: `https://localhost:7000/swagger`

#### Frontend (React App)

1. Navigate to the frontend directory:
   ```bash
   cd task-manager-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The React app will be available at: `http://localhost:3000`

### Option 3: Alternative Setup
See [ALTERNATIVE_SETUP.md](./ALTERNATIVE_SETUP.md) for additional setup options.

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task

## Technologies Used

### Backend
- C# .NET 8
- ASP.NET Core Web API
- In-memory data storage
- CORS enabled for frontend integration

### Frontend
- React 18 with TypeScript
- Axios for API calls
- Bootstrap 5 for styling
- React Hooks for state management

## Sample Data

The application comes with sample tasks pre-loaded for testing purposes.

## Development Notes

- The backend uses in-memory storage, so data will be reset when the server restarts
- CORS is configured to allow requests from `http://localhost:3000`
- The frontend is configured to make API calls to `https://localhost:7000/api`
