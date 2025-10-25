# Alternative Frontend Setup (If React-Scripts Continues to Fail)

## Option 1: Use Vite (Modern, Faster Alternative)

If `react-scripts` continues to have dependency issues, we can use Vite instead:

```powershell
# Navigate to frontend directory
cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 1\task-manager-frontend"

# Install Vite
npm install vite @vitejs/plugin-react

# Create vite.config.js
echo 'import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/api": {
        target: "https://localhost:7000",
        changeOrigin: true,
        secure: false
      }
    }
  }
})' > vite.config.js

# Update package.json scripts
npm pkg set scripts.start="vite"
npm pkg set scripts.build="vite build"

# Start with Vite
npm start
```

## Option 2: Use Create React App with Different Node Version

The issue might be Node.js version compatibility:

```powershell
# Check Node version
node --version

# If using Node 22+, try with Node 18
# Download Node 18 from: https://nodejs.org/dist/v18.19.0/
# Or use nvm to switch versions
```

## Option 3: Manual HTML/JS Setup (Simplest)

If React continues to fail, we can create a simple HTML/JavaScript version:

```powershell
# Create simple HTML file
cd "C:\Users\HP\OneDrive\Desktop\Appsian Assignment\Task 1\task-manager-frontend"

# Create index.html in public folder
echo '<!DOCTYPE html>
<html>
<head>
    <title>Task Manager</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div id="root"></div>
    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script type="text/babel" src="app.js"></script>
</body>
</html>' > public/index.html

# Create simple JavaScript app
echo 'const { useState, useEffect } = React;

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await axios.get("https://localhost:7000/api/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    
    try {
      const response = await axios.post("https://localhost:7000/api/tasks", {
        description: newTask
      });
      setTasks([...tasks, response.data]);
      setNewTask("");
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const toggleTask = async (task) => {
    try {
      const updatedTask = { ...task, isCompleted: !task.isCompleted };
      await axios.put(`https://localhost:7000/api/tasks/${task.id}`, updatedTask);
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (taskId) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    
    try {
      await axios.delete(`https://localhost:7000/api/tasks/${taskId}`);
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h1 className="h3 mb-0">Task Manager</h1>
            </div>
            <div className="card-body">
              <div className="input-group mb-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter task description..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                />
                <button
                  className="btn btn-primary"
                  onClick={addTask}
                  disabled={!newTask.trim()}
                >
                  Add Task
                </button>
              </div>
              
              <h5>Tasks ({tasks.length})</h5>
              
              {tasks.length === 0 ? (
                <p className="text-muted">No tasks yet. Add one above!</p>
              ) : (
                <div>
                  {tasks.map(task => (
                    <div key={task.id} className={`card mb-2 ${task.isCompleted ? "bg-light" : ""}`}>
                      <div className="card-body d-flex align-items-center">
                        <div className="form-check me-3">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={task.isCompleted}
                            onChange={() => toggleTask(task)}
                          />
                        </div>
                        <div className="flex-grow-1">
                          <span className={task.isCompleted ? "text-decoration-line-through text-muted" : ""}>
                            {task.description}
                          </span>
                        </div>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => deleteTask(task.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ReactDOM.render(<TaskManager />, document.getElementById("root"));' > public/app.js

# Start simple HTTP server
npx http-server public -p 3000
```

## Current Status Check

Let me know if the current `npm start` is working. If not, we can use one of these alternatives.

The main goal is to get your task manager working, and any of these approaches will achieve that!
