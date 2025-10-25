# Smart Scheduler - Quick Setup Guide

## 🚀 Quick Start (Windows)

1. **Double-click `start.bat`** - This will automatically:
   - Install all dependencies
   - Start the backend server
   - Start the frontend development server
   - Open both in separate windows

2. **Open your browser** and go to:
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000

## 🚀 Quick Start (Mac/Linux)

1. **Run the setup script**:
   ```bash
   chmod +x start.sh
   ./start.sh
   ```

2. **Open your browser** and go to:
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000

## 📋 Manual Setup

### Backend Setup
```bash
# Install dependencies
npm install

# Start the server
npm start
# or for development with auto-restart
npm run dev
```

### Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎯 How to Use

1. **Enter Project ID**: Give your project a unique identifier
2. **Add Tasks**: 
   - Click "Add Task" to create new tasks
   - Fill in task details:
     - **Title**: Name of the task
     - **Estimated Hours**: How long it will take
     - **Due Date**: When it needs to be completed
     - **Dependencies**: Other tasks that must be completed first (comma-separated)
3. **Schedule**: Click "Schedule Tasks" to get the optimal order
4. **View Results**: See the recommended task order with step-by-step instructions

## 📱 Features

- ✅ **Smart Algorithm**: Automatically orders tasks based on dependencies and due dates
- ✅ **Mobile-Friendly**: Works perfectly on phones and tablets
- ✅ **Real-time Feedback**: Loading indicators and error messages
- ✅ **Dependency Management**: Handle complex task relationships
- ✅ **Responsive Design**: Beautiful UI that adapts to any screen size

## 🔧 Example Project

The app comes pre-loaded with a sample project:

- **Design API** → **Implement Backend** → **Build Frontend** → **End-to-End Test**

This demonstrates how the algorithm handles dependencies and creates an optimal schedule.

## 🚀 Deployment

### Backend (Render)
1. Push code to GitHub
2. Connect repository to Render
3. Deploy automatically

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

## 🆘 Troubleshooting

**Port already in use?**
- Backend: Change PORT in server.js or .env file
- Frontend: Change port in vite.config.js

**Dependencies not installing?**
- Make sure you have Node.js installed (version 16+)
- Try deleting node_modules and running npm install again

**API not connecting?**
- Make sure backend is running on port 3000
- Check that frontend proxy is configured correctly in vite.config.js

## 📞 Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify both servers are running
4. Check that ports 3000 and 3001 are available
