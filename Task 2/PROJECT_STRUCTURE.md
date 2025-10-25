# Complete Project Structure with Full Paths

## 📁 Project Root Directory
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\
```

## 🔧 Backend API Files (.NET 8)

### Project Configuration
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\ProjectManager.API.csproj
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Program.cs
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\appsettings.json
```

### Models
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Models\User.cs
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Models\Project.cs
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Models\Task.cs
```

### DTOs (Data Transfer Objects)
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Models\DTOs\AuthDto.cs
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Models\DTOs\ProjectDto.cs
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Models\DTOs\TaskDto.cs
```

### Controllers
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Controllers\AuthController.cs
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Controllers\ProjectsController.cs
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Controllers\TasksController.cs
```

### Services
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Services\AuthService.cs
```

### Data Layer
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API\Data\ApplicationDbContext.cs
```

## 🎨 Frontend Files (React + TypeScript)

### Project Configuration
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\package.json
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\tsconfig.json
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\tailwind.config.js
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\postcss.config.js
```

### Public Assets
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\public\index.html
```

### Source Code
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\index.tsx
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\index.css
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\App.tsx
```

### Types
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\types\index.ts
```

### Services
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\services\api.ts
```

### Contexts
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\contexts\AuthContext.tsx
```

### Components
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\components\ProtectedRoute.tsx
```

### Pages
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\pages\Login.tsx
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\pages\Register.tsx
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\pages\Dashboard.tsx
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend\src\pages\ProjectDetails.tsx
```

## 📚 Documentation Files
```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\README.md
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\FEATURE_VERIFICATION.md
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\TESTING_GUIDE.md
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\PROJECT_STRUCTURE.md
```

## 🚀 Quick Commands to Run

### Backend (Terminal 1)
```bash
cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API"
dotnet restore
dotnet run
```

### Frontend (Terminal 2)
```bash
cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend"
npm install
npm start
```

## 📂 Directory Structure Summary

```
C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\
├── ProjectManager.API\                    # Backend API
│   ├── Controllers\                       # API Controllers
│   ├── Models\                           # Data Models
│   │   └── DTOs\                         # Data Transfer Objects
│   ├── Services\                         # Business Logic
│   ├── Data\                            # Database Context
│   ├── Program.cs                       # Application Entry Point
│   ├── ProjectManager.API.csproj        # Project File
│   └── appsettings.json                 # Configuration
├── project-manager-frontend\             # React Frontend
│   ├── public\                          # Static Assets
│   ├── src\                            # Source Code
│   │   ├── components\                 # Reusable Components
│   │   ├── contexts\                   # React Contexts
│   │   ├── pages\                      # Page Components
│   │   ├── services\                   # API Services
│   │   ├── types\                      # TypeScript Types
│   │   ├── App.tsx                     # Main App Component
│   │   ├── index.tsx                   # Entry Point
│   │   └── index.css                   # Global Styles
│   ├── package.json                    # Dependencies
│   ├── tsconfig.json                   # TypeScript Config
│   ├── tailwind.config.js             # Tailwind Config
│   └── postcss.config.js              # PostCSS Config
├── README.md                           # Main Documentation
├── FEATURE_VERIFICATION.md             # Feature Checklist
├── TESTING_GUIDE.md                    # Testing Instructions
└── PROJECT_STRUCTURE.md                # This File
```

## 🔧 Development Setup Commands

### 1. Backend Setup
```bash
# Navigate to backend
cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\ProjectManager.API"

# Restore packages
dotnet restore

# Run the application
dotnet run
```

### 2. Frontend Setup
```bash
# Navigate to frontend
cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 2\project-manager-frontend"

# Install dependencies
npm install

# Start development server
npm start
```

### 3. Access URLs
- **Backend API:** `https://localhost:7000`
- **Frontend App:** `http://localhost:3000`
- **API Documentation:** `https://localhost:7000/swagger`

## 📋 File Count Summary
- **Backend Files:** 8 files
- **Frontend Files:** 12 files
- **Documentation Files:** 4 files
- **Total Files:** 24 files

All files are properly organized and ready for development and testing!
