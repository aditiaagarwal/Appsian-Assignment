# Testing Guide - Task Manager Application

## Prerequisites Check

### 1. Verify Required Software Installation

**Check .NET 8 SDK:**
```powershell
dotnet --version
```
Expected output: `8.x.x` or higher

**Check Node.js:**
```powershell
node --version
```
Expected output: `v16.x.x` or higher

**Check npm:**
```powershell
npm --version
```
Expected output: `8.x.x` or higher

---

## Step-by-Step Testing Instructions

### Step 1: Test Backend API

1. **Open PowerShell/Command Prompt**
   - Press `Win + R`, type `powershell`, press Enter

2. **Navigate to Backend Directory**
   ```powershell
   cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 1\TaskManagerAPI"
   ```

3. **Restore Dependencies**
   ```powershell
   dotnet restore
   ```

4. **Run the Backend**
   ```powershell
   dotnet run
   ```

5. **Verify Backend is Running**
   - Look for output similar to:
   ```
   info: Microsoft.Hosting.Lifetime[14]
         Now listening on: https://localhost:7000
         Now listening on: http://localhost:5000
   ```

6. **Test API Endpoints** (Open new PowerShell window)
   
   **Test GET /api/tasks:**
   ```powershell
   curl -k https://localhost:7000/api/tasks
   ```
   
   **Expected Response:**
   ```json
   [
     {
       "id": "guid-here",
       "description": "Complete the task manager assignment",
       "isCompleted": false
     },
     {
       "id": "guid-here", 
       "description": "Review the code implementation",
       "isCompleted": true
     }
   ]
   ```

7. **Test Swagger UI**
   - Open browser and go to: `https://localhost:7000/swagger`
   - You should see the API documentation
   - Test endpoints directly from Swagger UI

### Step 2: Test Frontend Application

1. **Open New PowerShell Window**
   - Keep backend running in the first window

2. **Navigate to Frontend Directory**
   ```powershell
   cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 1\task-manager-frontend"
   ```

3. **Install Dependencies** (if not already done)
   ```powershell
   npm install
   ```

4. **Start Frontend Development Server**
   ```powershell
   npm start
   ```

5. **Verify Frontend is Running**
   - Browser should automatically open to `http://localhost:3000`
   - If not, manually open browser and navigate to `http://localhost:3000`

### Step 3: Functional Testing

#### Test 1: Display Tasks
- ✅ **Expected**: You should see 2 sample tasks loaded
- ✅ **Expected**: Task count shows "Tasks (2)"
- ✅ **Expected**: One task shows as completed (strikethrough)

#### Test 2: Add New Task
1. Type a task description in the input field
2. Click "Add Task" button
3. ✅ **Expected**: New task appears in the list
4. ✅ **Expected**: Task count increases
5. ✅ **Expected**: Input field clears

#### Test 3: Toggle Task Completion
1. Click the checkbox next to any task
2. ✅ **Expected**: Task shows strikethrough and muted color
3. ✅ **Expected**: Click again to uncheck
4. ✅ **Expected**: Task returns to normal appearance

#### Test 4: Delete Task
1. Click "Delete" button on any task
2. ✅ **Expected**: Confirmation dialog appears
3. Click "OK" to confirm
4. ✅ **Expected**: Task disappears from list
5. ✅ **Expected**: Task count decreases

#### Test 5: Error Handling
1. Stop the backend server (Ctrl+C in backend PowerShell)
2. Try to add a new task in frontend
3. ✅ **Expected**: Error message appears
4. ✅ **Expected**: "Retry" button is available
5. Restart backend and click "Retry"
6. ✅ **Expected**: Tasks load successfully

### Step 4: Browser Developer Tools Testing

1. **Open Developer Tools**
   - Press `F12` in browser
   - Go to "Network" tab

2. **Monitor API Calls**
   - Add a new task
   - ✅ **Expected**: See POST request to `/api/tasks`
   - Toggle completion
   - ✅ **Expected**: See PUT request to `/api/tasks/{id}`
   - Delete task
   - ✅ **Expected**: See DELETE request to `/api/tasks/{id}`

3. **Check Console for Errors**
   - Go to "Console" tab
   - ✅ **Expected**: No JavaScript errors
   - ✅ **Expected**: API calls logged

### Step 5: Responsive Design Testing

1. **Test Mobile View**
   - Press `F12` → Click device icon
   - Select mobile device (e.g., iPhone)
   - ✅ **Expected**: UI adapts to mobile screen

2. **Test Different Screen Sizes**
   - Resize browser window
   - ✅ **Expected**: Layout remains functional

---

## Troubleshooting Common Issues

### Issue 1: Backend Won't Start
**Error**: `dotnet` command not found
**Solution**: 
1. Install .NET 8 SDK from: https://dotnet.microsoft.com/download/dotnet/8.0
2. Restart PowerShell after installation

### Issue 2: Frontend Won't Start
**Error**: `npm` command not found
**Solution**:
1. Install Node.js from: https://nodejs.org/
2. Restart PowerShell after installation

### Issue 3: CORS Errors
**Error**: "Access to XMLHttpRequest has been blocked by CORS policy"
**Solution**:
1. Ensure backend is running on `https://localhost:7000`
2. Ensure frontend is running on `http://localhost:3000`
3. Check CORS configuration in `Program.cs`

### Issue 4: API Connection Failed
**Error**: "Failed to load tasks"
**Solution**:
1. Verify backend is running
2. Check if `https://localhost:7000/api/tasks` is accessible in browser
3. Check Windows Firewall settings

### Issue 5: SSL Certificate Issues
**Error**: SSL/TLS certificate errors
**Solution**:
1. Use `-k` flag with curl commands
2. Accept certificate warnings in browser
3. For development, this is normal

---

## Expected Test Results Summary

✅ **Backend Tests**:
- API starts successfully on ports 5000/7000
- All 4 endpoints respond correctly
- Swagger UI accessible
- Sample data loads

✅ **Frontend Tests**:
- React app starts on port 3000
- Tasks display correctly
- Add/Update/Delete operations work
- Error handling works
- Responsive design works

✅ **Integration Tests**:
- Frontend successfully communicates with backend
- Real-time updates work
- CORS configuration works
- All CRUD operations functional

---

## Performance Testing (Optional)

1. **Load Testing**:
   - Add 10+ tasks quickly
   - ✅ **Expected**: All tasks appear correctly
   - ✅ **Expected**: No performance issues

2. **Concurrent Operations**:
   - Toggle multiple tasks simultaneously
   - ✅ **Expected**: All updates work correctly

3. **Browser Compatibility**:
   - Test in Chrome, Firefox, Edge
   - ✅ **Expected**: Works in all browsers

---

## Final Verification Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors  
- [ ] Tasks display correctly
- [ ] Add task works
- [ ] Toggle completion works
- [ ] Delete task works
- [ ] Error handling works
- [ ] Responsive design works
- [ ] No console errors
- [ ] API calls visible in Network tab
- [ ] Swagger UI accessible

**If all items are checked ✅, your application is working perfectly!**
