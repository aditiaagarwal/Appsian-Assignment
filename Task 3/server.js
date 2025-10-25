const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Smart scheduling algorithm
function calculateOptimalSchedule(tasks) {
  // Create a graph representation of tasks and dependencies
  const taskMap = new Map();
  const inDegree = new Map();
  const dependencies = new Map();
  
  // Initialize data structures
  tasks.forEach(task => {
    taskMap.set(task.title, task);
    inDegree.set(task.title, 0);
    dependencies.set(task.title, []);
  });
  
  // Build dependency graph and calculate in-degrees
  tasks.forEach(task => {
    task.dependencies.forEach(dep => {
      if (taskMap.has(dep)) {
        dependencies.get(dep).push(task.title);
        inDegree.set(task.title, inDegree.get(task.title) + 1);
      }
    });
  });
  
  // Topological sort with priority based on due date and estimated hours
  const queue = [];
  const result = [];
  
  // Find all tasks with no dependencies
  for (const [taskName, degree] of inDegree) {
    if (degree === 0) {
      queue.push(taskName);
    }
  }
  
  // Sort queue by due date (earliest first), then by estimated hours (shorter first)
  queue.sort((a, b) => {
    const taskA = taskMap.get(a);
    const taskB = taskMap.get(b);
    
    const dateA = new Date(taskA.dueDate);
    const dateB = new Date(taskB.dueDate);
    
    if (dateA.getTime() !== dateB.getTime()) {
      return dateA - dateB;
    }
    
    return taskA.estimatedHours - taskB.estimatedHours;
  });
  
  while (queue.length > 0) {
    const current = queue.shift();
    result.push(current);
    
    // Process dependent tasks
    dependencies.get(current).forEach(dependent => {
      inDegree.set(dependent, inDegree.get(dependent) - 1);
      
      if (inDegree.get(dependent) === 0) {
        queue.push(dependent);
        
        // Re-sort queue to maintain priority order
        queue.sort((a, b) => {
          const taskA = taskMap.get(a);
          const taskB = taskMap.get(b);
          
          const dateA = new Date(taskA.dueDate);
          const dateB = new Date(taskB.dueDate);
          
          if (dateA.getTime() !== dateB.getTime()) {
            return dateA - dateB;
          }
          
          return taskA.estimatedHours - taskB.estimatedHours;
        });
      }
    });
  }
  
  // Check for circular dependencies
  if (result.length !== tasks.length) {
    throw new Error('Circular dependency detected in tasks');
  }
  
  return result;
}

// API Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Smart Scheduler API',
    version: '1.0.0',
    endpoints: {
      'POST /api/v1/projects/:projectId/schedule': 'Schedule tasks for a project'
    }
  });
});

app.post('/api/v1/projects/:projectId/schedule', (req, res) => {
  try {
    const { projectId } = req.params;
    const { tasks } = req.body;
    
    // Validate input
    if (!tasks || !Array.isArray(tasks)) {
      return res.status(400).json({
        error: 'Invalid input: tasks must be an array'
      });
    }
    
    if (tasks.length === 0) {
      return res.status(400).json({
        error: 'Invalid input: tasks array cannot be empty'
      });
    }
    
    // Validate each task
    for (const task of tasks) {
      if (!task.title || typeof task.title !== 'string') {
        return res.status(400).json({
          error: 'Invalid task: title is required and must be a string'
        });
      }
      
      if (!task.estimatedHours || typeof task.estimatedHours !== 'number' || task.estimatedHours <= 0) {
        return res.status(400).json({
          error: 'Invalid task: estimatedHours must be a positive number'
        });
      }
      
      if (!task.dueDate || typeof task.dueDate !== 'string') {
        return res.status(400).json({
          error: 'Invalid task: dueDate is required and must be a string'
        });
      }
      
      // Validate date format
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(task.dueDate)) {
        return res.status(400).json({
          error: 'Invalid task: dueDate must be in YYYY-MM-DD format'
        });
      }
      
      if (!Array.isArray(task.dependencies)) {
        return res.status(400).json({
          error: 'Invalid task: dependencies must be an array'
        });
      }
    }
    
    // Calculate optimal schedule
    const recommendedOrder = calculateOptimalSchedule(tasks);
    
    res.json({
      projectId,
      recommendedOrder,
      totalTasks: tasks.length,
      totalEstimatedHours: tasks.reduce((sum, task) => sum + task.estimatedHours, 0)
    });
    
  } catch (error) {
    console.error('Scheduling error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

app.listen(PORT, () => {
  console.log(`Smart Scheduler API running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} for API documentation`);
});
