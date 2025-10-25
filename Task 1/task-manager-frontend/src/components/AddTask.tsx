import React, { useState } from 'react';
import { TaskItem } from '../types/TaskItem';
import { taskApi } from '../services/taskApi';

interface AddTaskProps {
  onTaskAdded: (task: TaskItem) => void;
}

const AddTask = ({ onTaskAdded }: AddTaskProps) => {
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsLoading(true);
    try {
      const newTask = await taskApi.createTask(description.trim());
      onTaskAdded(newTask);
      setDescription('');
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to create task. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Enter task description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading || !description.trim()}
        >
          {isLoading ? 'Adding...' : 'Add Task'}
        </button>
      </div>
    </form>
  );
};

export default AddTask;
