# Smart Scheduler API

A full-stack application that helps users plan their work automatically using intelligent task scheduling algorithms.

## Features

- **Smart Scheduling Algorithm**: Uses topological sorting with priority-based ordering
- **Dependency Management**: Handles complex task dependencies
- **Mobile-Friendly Design**: Responsive UI that works on all devices
- **Real-time Feedback**: Loading indicators and error handling
- **Modern UI**: Beautiful, intuitive interface

## Project Structure

```
smart-scheduler/
├── server.js              # Backend API server
├── package.json           # Backend dependencies
├── frontend/              # React frontend
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Styles
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
└── README.md
```

## API Endpoint

### POST `/api/v1/projects/{projectId}/schedule`

Schedules tasks for optimal execution order.

**Request Body:**
```json
{
  "tasks": [
    {
      "title": "Design API",
      "estimatedHours": 5,
      "dueDate": "2025-10-25",
      "dependencies": []
    },
    {
      "title": "Implement Backend",
      "estimatedHours": 12,
      "dueDate": "2025-10-28",
      "dependencies": ["Design API"]
    }
  ]
}
```

**Response:**
```json
{
  "projectId": "my-project",
  "recommendedOrder": ["Design API", "Implement Backend"],
  "totalTasks": 2,
  "totalEstimatedHours": 17
}
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Option 1: Automated Setup (Windows)
```bash
start.bat
```

### Option 2: Manual Setup

#### Backend Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
# or for development
npm run dev
```

The API will be available at `http://localhost:3000`

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3001`

### Option 3: Production Build
```bash
npm run build
```

## Algorithm Details

The scheduling algorithm uses:

1. **Topological Sorting**: Ensures dependencies are respected
2. **Priority Ordering**: Tasks are ordered by:
   - Due date (earliest first)
   - Estimated hours (shorter tasks first)
3. **Circular Dependency Detection**: Prevents infinite loops
4. **Dynamic Re-sorting**: Maintains priority as dependencies are resolved

## Deployment

### Backend (Render)

1. Connect your GitHub repository to Render
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Set environment variable: `NODE_ENV=production`

### Frontend (Vercel)

1. Connect your GitHub repository to Vercel
2. Set build command: `cd frontend && npm run build`
3. Set output directory: `frontend/dist`
4. Set install command: `cd frontend && npm install`

## Usage

1. Open the frontend application
2. Enter a project ID
3. Add tasks with their details:
   - Title
   - Estimated hours
   - Due date
   - Dependencies (comma-separated task titles)
4. Click "Schedule Tasks" to get the optimal order
5. View the recommended schedule

## Example

The application comes pre-loaded with an example project:

- **Design API** (5 hours, due 2025-10-25)
- **Implement Backend** (12 hours, due 2025-10-28, depends on Design API)
- **Build Frontend** (10 hours, due 2025-10-30, depends on Design API)
- **End-to-End Test** (8 hours, due 2025-10-31, depends on both Backend and Frontend)

The algorithm will schedule them in the optimal order considering dependencies and due dates.

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: React, Vite
- **Styling**: CSS3 with modern features
- **HTTP Client**: Axios
- **Deployment**: Render (backend), Vercel (frontend)
