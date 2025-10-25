# Testing Guide - Project Manager Application

## 🚀 Quick Start Testing

### Prerequisites
- .NET 8 SDK installed
- Node.js (v16 or higher) installed
- A modern web browser

## 📋 Step-by-Step Testing Instructions

### 1. Backend API Testing

#### Start the Backend Server
```bash
# Navigate to the backend directory
cd ProjectManager.API

# Restore packages
dotnet restore

# Run the application
dotnet run
```

**Expected Output:**
- API will start on `https://localhost:7000` (or similar port)
- You should see: "Now listening on: https://localhost:7000"
- Database will be automatically created

#### Test API Endpoints (Optional - using curl or Postman)

**1. Test User Registration:**
```bash
curl -X POST "https://localhost:7000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**2. Test User Login:**
```bash
curl -X POST "https://localhost:7000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### 2. Frontend Testing

#### Start the Frontend Server
```bash
# Open a new terminal
# Navigate to the frontend directory
cd project-manager-frontend

# Install dependencies
npm install

# Start the development server
npm start
```

**Expected Output:**
- React app will start on `http://localhost:3000`
- Browser should automatically open
- You should see the login page

## 🧪 Complete User Journey Testing

### Test 1: User Registration
1. **Navigate to:** `http://localhost:3000`
2. **Click:** "Don't have an account? Sign up"
3. **Fill out the form:**
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
4. **Click:** "Create account"
5. **Expected Result:** You should be automatically logged in and redirected to the dashboard

### Test 2: User Login
1. **Navigate to:** `http://localhost:3000/login`
2. **Fill out the form:**
   - Username: `testuser`
   - Password: `password123`
3. **Click:** "Sign in"
4. **Expected Result:** You should be redirected to the dashboard

### Test 3: Project Management

#### Create a Project
1. **On the Dashboard:** Click "Create Project"
2. **Fill out the form:**
   - Title: `My First Project`
   - Description: `This is a test project`
3. **Click:** "Create"
4. **Expected Result:** Project appears in the dashboard with 0 tasks

#### Create Another Project
1. **Click:** "Create Project" again
2. **Fill out the form:**
   - Title: `Web Development`
   - Description: `Frontend and backend development tasks`
3. **Click:** "Create"
4. **Expected Result:** You now have 2 projects visible

### Test 4: Task Management

#### Navigate to Project Details
1. **Click:** "View Details" on any project
2. **Expected Result:** You should see the project details page with an empty task list

#### Create Tasks
1. **Click:** "Add Task"
2. **Fill out the form:**
   - Title: `Design the database schema`
   - Due Date: `2024-12-31`
3. **Click:** "Create"
4. **Expected Result:** Task appears in the list

#### Create More Tasks
1. **Click:** "Add Task" again
2. **Fill out the form:**
   - Title: `Implement user authentication`
   - Due Date: `2024-12-25`
3. **Click:** "Create"
4. **Expected Result:** You now have 2 tasks

#### Test Task Completion
1. **Click the checkbox** next to any task
2. **Expected Result:** Task should be marked as completed (strikethrough)

#### Test Task Editing
1. **Click:** "Edit" on any task
2. **Modify the title** and/or due date
3. **Click:** "Save"
4. **Expected Result:** Changes should be saved

#### Test Task Deletion
1. **Click:** "Delete" on any task
2. **Confirm** the deletion
3. **Expected Result:** Task should be removed

### Test 5: Navigation and Security

#### Test Protected Routes
1. **Open a new browser tab**
2. **Navigate directly to:** `http://localhost:3000/dashboard`
3. **Expected Result:** You should be redirected to the login page

#### Test Logout
1. **Click:** "Logout" in the top navigation
2. **Expected Result:** You should be redirected to the login page

#### Test Login Persistence
1. **Close the browser completely**
2. **Reopen and navigate to:** `http://localhost:3000`
3. **Expected Result:** You should still be logged in (token persistence)

### Test 6: Error Handling

#### Test Invalid Login
1. **Navigate to:** `http://localhost:3000/login`
2. **Enter wrong credentials:**
   - Username: `wronguser`
   - Password: `wrongpass`
3. **Click:** "Sign in"
4. **Expected Result:** Error message should appear

#### Test Form Validation
1. **Try to create a project with empty title**
2. **Expected Result:** Form should not submit
3. **Try to create a task with empty title**
4. **Expected Result:** Form should not submit

#### Test Registration Validation
1. **Navigate to:** `http://localhost:3000/register`
2. **Try to register with:**
   - Username: `testuser` (already exists)
   - Email: `test@example.com` (already exists)
   - Password: `123` (too short)
3. **Expected Result:** Appropriate error messages should appear

## 🔍 Advanced Testing

### Test API with Swagger (Optional)
1. **Navigate to:** `https://localhost:7000/swagger`
2. **Explore the API documentation**
3. **Test endpoints directly from the browser**

### Test Database
1. **Check if SQLite database is created:** Look for `projectmanager.db` in the backend directory
2. **Database contains:** Users, Projects, and Tasks tables with proper relationships

### Test Responsive Design
1. **Resize browser window** to mobile size
2. **Expected Result:** Layout should adapt properly
3. **Test on mobile device** if available

## 🐛 Troubleshooting

### Common Issues and Solutions

#### Backend Issues
- **Port already in use:** Change the port in `launchSettings.json`
- **Database errors:** Delete `projectmanager.db` and restart
- **CORS errors:** Check CORS configuration in `Program.cs`

#### Frontend Issues
- **Port 3000 in use:** React will automatically use port 3001
- **API connection errors:** Check if backend is running on correct port
- **Build errors:** Run `npm install` again

#### Authentication Issues
- **Token expired:** Logout and login again
- **401 errors:** Check if JWT configuration is correct
- **CORS issues:** Verify CORS policy allows localhost:3000

## 📊 Expected Results Summary

After completing all tests, you should have:

1. ✅ **User Account:** Successfully registered and logged in
2. ✅ **Projects:** At least 2 projects created
3. ✅ **Tasks:** Multiple tasks with different completion statuses
4. ✅ **Navigation:** Smooth navigation between all pages
5. ✅ **Security:** Proper authentication and authorization
6. ✅ **Validation:** Form validation working correctly
7. ✅ **Error Handling:** Appropriate error messages displayed
8. ✅ **Responsive Design:** Works on different screen sizes

## 🎯 Performance Testing

### Load Testing (Optional)
1. **Create multiple projects** (10-20)
2. **Add many tasks** to each project
3. **Test navigation** between projects
4. **Expected Result:** Application should remain responsive

### Data Persistence Testing
1. **Create projects and tasks**
2. **Restart both servers**
3. **Login again**
4. **Expected Result:** All data should be preserved

## 🚀 Production Readiness Checklist

- [ ] All features working correctly
- [ ] No console errors in browser
- [ ] No errors in backend logs
- [ ] Database persistence working
- [ ] Authentication flow complete
- [ ] Form validation working
- [ ] Error handling appropriate
- [ ] Responsive design functional

**The application is ready for production use!** 🎉
