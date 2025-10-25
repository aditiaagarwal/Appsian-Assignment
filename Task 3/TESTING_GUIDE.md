# Smart Scheduler - Complete Testing Guide

## 🚀 Step-by-Step Testing Instructions

### **Phase 1: Backend API Testing**

#### Step 1: Start the Backend Server
```bash
# Navigate to project root
cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 3"

# Install dependencies (if not already done)
npm install

# Start the server
node server.js
```

**Expected Output:**
```
Smart Scheduler API running on port 3000
Visit http://localhost:3000 for API documentation
```

#### Step 2: Test API Health Check
Open a new terminal/PowerShell window and run:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000" -Method GET
```

**Expected Response:**
```json
{
  "message": "Smart Scheduler API",
  "version": "1.0.0",
  "endpoints": {
    "POST /api/v1/projects/:projectId/schedule": "Schedule tasks for a project"
  }
}
```

#### Step 3: Test Valid Scheduling Request
```powershell
$body = @{
    tasks = @(
        @{
            title = "Design API"
            estimatedHours = 5
            dueDate = "2025-10-25"
            dependencies = @()
        },
        @{
            title = "Implement Backend"
            estimatedHours = 12
            dueDate = "2025-10-28"
            dependencies = @("Design API")
        },
        @{
            title = "Build Frontend"
            estimatedHours = 10
            dueDate = "2025-10-30"
            dependencies = @("Design API")
        },
        @{
            title = "End-to-End Test"
            estimatedHours = 8
            dueDate = "2025-10-31"
            dependencies = @("Implement Backend", "Build Frontend")
        }
    )
} | ConvertTo-Json -Depth 3

Invoke-RestMethod -Uri "http://localhost:3000/api/v1/projects/test-project/schedule" -Method POST -ContentType "application/json" -Body $body
```

**Expected Response:**
```json
{
  "projectId": "test-project",
  "recommendedOrder": ["Design API", "Implement Backend", "Build Frontend", "End-to-End Test"],
  "totalTasks": 4,
  "totalEstimatedHours": 35
}
```

#### Step 4: Test Error Handling
```powershell
# Test empty tasks array
Invoke-RestMethod -Uri "http://localhost:3000/api/v1/projects/test-project/schedule" -Method POST -ContentType "application/json" -Body '{"tasks":[]}'
```

**Expected Response:** Error message about empty tasks array

```powershell
# Test invalid task data
Invoke-RestMethod -Uri "http://localhost:3000/api/v1/projects/test-project/schedule" -Method POST -ContentType "application/json" -Body '{"tasks":[{"title":"","estimatedHours":-1,"dueDate":"invalid","dependencies":[]}]}'
```

**Expected Response:** Error messages about invalid task data

### **Phase 2: Frontend Testing**

#### Step 5: Install Frontend Dependencies
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

**Expected Output:**
```
added 133 packages, and audited 134 packages in 19s
```

#### Step 6: Start Frontend Development Server
```bash
# Start the development server
npm run dev
```

**Expected Output:**
```
  VITE v5.4.21  ready in 500 ms

  ➜  Local:   http://localhost:3001/
  ➜  Network: use --host to expose
```

#### Step 7: Test Frontend Interface
1. **Open Browser:** Go to `http://localhost:3001`
2. **Verify UI Elements:**
   - ✅ Header with "Smart Scheduler" title
   - ✅ Project ID input field (default: "my-project")
   - ✅ 4 pre-loaded example tasks
   - ✅ "Add Task" button
   - ✅ "Schedule Tasks" button
   - ✅ "Reset" button

#### Step 8: Test Task Management
1. **Add New Task:**
   - Click "Add Task" button
   - Fill in task details:
     - Title: "New Task"
     - Estimated Hours: 3
     - Due Date: 2025-11-01
     - Dependencies: "Design API"
   - Verify task appears in the list

2. **Remove Task:**
   - Click "Remove" button on any task
   - Verify task is removed
   - Try to remove the last task (should be disabled)

3. **Edit Task:**
   - Modify task title, hours, or date
   - Verify changes are saved

#### Step 9: Test Scheduling Functionality
1. **Click "Schedule Tasks" button**
2. **Verify Loading State:**
   - Button shows spinner and "Scheduling..." text
   - Button is disabled during loading
3. **Verify Results:**
   - Results box appears with blue background
   - Shows "Recommended Schedule" heading
   - Displays total tasks and hours
   - Shows numbered list of tasks in optimal order

#### Step 10: Test Error Handling
1. **Clear all task titles** and click "Schedule Tasks"
2. **Verify Error Message:** Red error box appears
3. **Reset form** and test with invalid data

### **Phase 3: Mobile Responsiveness Testing**

#### Step 11: Test Mobile Layout
1. **Open Browser Developer Tools** (F12)
2. **Switch to Mobile View:**
   - Click device toggle icon
   - Select "iPhone 12 Pro" or similar
   - Set width to 375px
3. **Verify Mobile Layout:**
   - ✅ Header title is smaller (2rem instead of 3rem)
   - ✅ Form rows stack vertically
   - ✅ Task headers stack vertically
   - ✅ Card padding is reduced
   - ✅ All buttons are touch-friendly

#### Step 12: Test Different Screen Sizes
- **Desktop:** 1920x1080 - Full layout
- **Tablet:** 768px width - Form rows stack
- **Mobile:** 375px width - All mobile optimizations

### **Phase 4: Build and Deployment Testing**

#### Step 13: Test Frontend Build
```bash
# In frontend directory
npm run build
```

**Expected Output:**
```
vite v5.4.21 building for production...
✓ 81 modules transformed.
dist/index.html                   0.67 kB │ gzip:  0.38 kB
dist/assets/index-CNgFxdew.css    4.26 kB │ gzip:  1.46 kB
dist/assets/index-DMA-GFyB.js   183.10 kB │ gzip: 61.50 kB │ map: 530.86 kB
✓ built in 970ms
```

#### Step 14: Test Production Build
```bash
# Test the built application
npm run preview
```

**Expected Output:**
```
  ➜  Local:   http://localhost:4173/
  ➜  Network: use --host to expose
```

### **Phase 5: Advanced Testing**

#### Step 15: Test Complex Dependencies
Create a complex task scenario:
```json
{
  "tasks": [
    {
      "title": "Task A",
      "estimatedHours": 2,
      "dueDate": "2025-10-30",
      "dependencies": []
    },
    {
      "title": "Task B", 
      "estimatedHours": 3,
      "dueDate": "2025-10-25",
      "dependencies": ["Task A"]
    },
    {
      "title": "Task C",
      "estimatedHours": 1,
      "dueDate": "2025-10-25", 
      "dependencies": ["Task A"]
    },
    {
      "title": "Task D",
      "estimatedHours": 4,
      "dueDate": "2025-10-28",
      "dependencies": ["Task B", "Task C"]
    }
  ]
}
```

**Expected Order:** Task A → Task B → Task C → Task D (or Task A → Task C → Task B → Task D)

#### Step 16: Test Circular Dependency Detection
```json
{
  "tasks": [
    {
      "title": "Task A",
      "estimatedHours": 2,
      "dueDate": "2025-10-25",
      "dependencies": ["Task B"]
    },
    {
      "title": "Task B",
      "estimatedHours": 3,
      "dueDate": "2025-10-26", 
      "dependencies": ["Task A"]
    }
  ]
}
```

**Expected Result:** Error message about circular dependency

### **Phase 6: Performance Testing**

#### Step 17: Test with Many Tasks
Create 20+ tasks with complex dependencies and verify:
- ✅ Algorithm handles large task sets
- ✅ UI remains responsive
- ✅ Results display correctly

#### Step 18: Test Concurrent Requests
Make multiple API requests simultaneously to verify:
- ✅ Server handles concurrent requests
- ✅ No race conditions
- ✅ Proper error handling

## 🎯 **Success Criteria Checklist**

### **Backend API:**
- ✅ Server starts without errors
- ✅ Health check endpoint responds
- ✅ Valid scheduling request returns correct order
- ✅ Error handling works for invalid inputs
- ✅ Circular dependency detection works

### **Frontend UI:**
- ✅ All UI elements render correctly
- ✅ Task management (add/edit/remove) works
- ✅ Loading states display properly
- ✅ Results display in correct format
- ✅ Error messages show appropriately

### **Mobile Responsiveness:**
- ✅ Layout adapts to mobile screens
- ✅ Touch targets are appropriate size
- ✅ Text remains readable
- ✅ Forms stack vertically on mobile

### **Build Process:**
- ✅ Frontend builds without errors
- ✅ Production build is optimized
- ✅ All assets are generated correctly

### **Advanced Features:**
- ✅ Complex dependency scenarios work
- ✅ Circular dependency detection
- ✅ Large task sets handled efficiently
- ✅ Concurrent requests handled properly

## 🚨 **Troubleshooting Common Issues**

### **Backend Issues:**
- **Port already in use:** Change PORT in server.js or kill process using port 3000
- **Dependencies not installing:** Delete node_modules and run `npm install` again
- **API not responding:** Check if server is running and accessible

### **Frontend Issues:**
- **Build fails:** Check for syntax errors in React components
- **Styling issues:** Verify CSS is loading correctly
- **API connection fails:** Check proxy configuration in vite.config.js

### **Mobile Issues:**
- **Layout broken:** Check media queries in CSS
- **Touch targets too small:** Verify button sizes are adequate
- **Text too small:** Check font sizes in mobile breakpoints

## 📊 **Expected Performance Metrics**

- **Backend Response Time:** < 100ms for typical requests
- **Frontend Build Time:** < 2 seconds
- **Bundle Size:** ~180KB gzipped
- **Mobile Layout:** Responsive down to 320px width
- **API Throughput:** Handles 100+ concurrent requests

## ✅ **Final Verification**

After completing all steps, you should have:
1. ✅ Working backend API with smart scheduling
2. ✅ Responsive React frontend
3. ✅ Mobile-friendly design
4. ✅ Loading indicators and error handling
5. ✅ Production-ready build
6. ✅ Comprehensive testing coverage

The application is fully functional and ready for deployment!
