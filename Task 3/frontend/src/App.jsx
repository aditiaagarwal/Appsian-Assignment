import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [projectId, setProjectId] = useState('my-project');
  const [tasks, setTasks] = useState([
    {
      title: 'Design API',
      estimatedHours: 5,
      dueDate: '2025-10-25',
      dependencies: [],
      dependenciesInput: ''
    },
    {
      title: 'Implement Backend',
      estimatedHours: 12,
      dueDate: '2025-10-28',
      dependencies: ['Design API'],
      dependenciesInput: 'Design API'
    },
    {
      title: 'Build Frontend',
      estimatedHours: 10,
      dueDate: '2025-10-30',
      dependencies: ['Design API'],
      dependenciesInput: 'Design API'
    },
    {
      title: 'End-to-End Test',
      estimatedHours: 8,
      dueDate: '2025-10-31',
      dependencies: ['Implement Backend', 'Build Frontend'],
      dependenciesInput: 'Implement Backend, Build Frontend'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const addTask = () => {
    const newTask = {
      title: '',
      estimatedHours: 1,
      dueDate: new Date().toISOString().split('T')[0],
      dependencies: [],
      dependenciesInput: ''
    };
    setTasks([...tasks, newTask]);
  };

  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const updateTask = (index, field, value) => {
    const newTasks = [...tasks];
    if (field === 'dependencies') {
      // Store the raw input value for display, but keep the processed array for the task
      newTasks[index].dependenciesInput = value;
      newTasks[index][field] = value.split(',').map(dep => dep.trim()).filter(dep => dep);
    } else if (field === 'estimatedHours') {
      newTasks[index][field] = parseInt(value) || 1;
    } else {
      newTasks[index][field] = value;
    }
    setTasks(newTasks);
  };

  const scheduleTasks = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Validate tasks
      const validTasks = tasks.filter(task => task.title.trim());
      if (validTasks.length === 0) {
        throw new Error('Please add at least one task with a title');
      }

      const response = await axios.post(`/api/v1/projects/${projectId}/schedule`, {
        tasks: validTasks
      });

      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'An error occurred while scheduling tasks');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTasks([
      {
        title: 'Design API',
        estimatedHours: 5,
        dueDate: '2025-10-25',
        dependencies: [],
        dependenciesInput: ''
      },
      {
        title: 'Implement Backend',
        estimatedHours: 12,
        dueDate: '2025-10-28',
        dependencies: ['Design API'],
        dependenciesInput: 'Design API'
      },
      {
        title: 'Build Frontend',
        estimatedHours: 10,
        dueDate: '2025-10-30',
        dependencies: ['Design API'],
        dependenciesInput: 'Design API'
      },
      {
        title: 'End-to-End Test',
        estimatedHours: 8,
        dueDate: '2025-10-31',
        dependencies: ['Implement Backend', 'Build Frontend'],
        dependenciesInput: 'Implement Backend, Build Frontend'
      }
    ]);
    setResult(null);
    setError(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Smart Scheduler</h1>
        <p>Plan your work automatically with intelligent task scheduling</p>
      </div>

      <div className="card">
        <div className="form-group">
          <label htmlFor="projectId">Project ID</label>
          <input
            id="projectId"
            type="text"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="project-id-input"
            placeholder="Enter project ID"
          />
        </div>

        <h2 style={{ marginBottom: '24px', color: '#1e293b' }}>Tasks</h2>
        
        {tasks.map((task, index) => (
          <div key={index} className="task-item">
            <div className="task-header">
              <input
                type="text"
                value={task.title}
                onChange={(e) => updateTask(index, 'title', e.target.value)}
                placeholder="Task title"
                style={{ flex: 1, marginRight: '12px' }}
              />
              <button
                onClick={() => removeTask(index)}
                className="remove-btn"
                disabled={tasks.length === 1}
              >
                Remove
              </button>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Estimated Hours</label>
                <input
                  type="number"
                  min="1"
                  value={task.estimatedHours}
                  onChange={(e) => updateTask(index, 'estimatedHours', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={task.dueDate}
                  onChange={(e) => updateTask(index, 'dueDate', e.target.value)}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Dependencies (comma-separated task titles)</label>
              <input
                type="text"
                value={task.dependenciesInput || task.dependencies.join(', ')}
                onChange={(e) => updateTask(index, 'dependencies', e.target.value)}
                placeholder="e.g., Design API, Implement Backend"
              />
            </div>
          </div>
        ))}

        <button onClick={addTask} className="add-task-btn">
          + Add Task
        </button>

        <div style={{ marginTop: '32px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={scheduleTasks}
            disabled={loading || tasks.filter(t => t.title.trim()).length === 0}
            className="btn"
          >
            {loading ? (
              <>
                <div className="spinner"></div>
                Scheduling...
              </>
            ) : (
              'Schedule Tasks'
            )}
          </button>
          
          <button onClick={resetForm} className="btn btn-secondary">
            Reset
          </button>
        </div>

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="results">
            <h3>Recommended Schedule</h3>
            <p style={{ marginBottom: '16px', color: '#0c4a6e' }}>
              Total Tasks: {result.totalTasks} | Total Hours: {result.totalEstimatedHours}
            </p>
            <ol className="schedule-list">
              {result.recommendedOrder.map((taskTitle, index) => (
                <li key={index} className="schedule-item">
                  <span>{taskTitle}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
