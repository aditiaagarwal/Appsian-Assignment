import React, { useState } from 'react';
import { TaskItem } from '../types/TaskItem';
import { taskApi } from '../services/taskApi';

interface TaskItemComponentProps {
  task: TaskItem;
  onTaskUpdated: (task: TaskItem) => void;
  onTaskDeleted: (taskId: string) => void;
}

const TaskItemComponent = ({ task, onTaskUpdated, onTaskDeleted }: TaskItemComponentProps) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggleComplete = async () => {
    setIsUpdating(true);
    try {
      const updatedTask = { ...task, isCompleted: !task.isCompleted };
      await taskApi.updateTask(task.id, updatedTask);
      onTaskUpdated(updatedTask);
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    setIsDeleting(true);
    try {
      await taskApi.deleteTask(task.id);
      onTaskDeleted(task.id);
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className={`card mb-2 ${task.isCompleted ? 'bg-light' : ''}`}>
      <div className="card-body d-flex align-items-center">
        <div className="form-check me-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={task.isCompleted}
            onChange={handleToggleComplete}
            disabled={isUpdating}
          />
        </div>
        <div className="flex-grow-1">
          <span
            className={`${
              task.isCompleted ? 'text-decoration-line-through text-muted' : ''
            }`}
          >
            {task.description}
          </span>
        </div>
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  );
};

export default TaskItemComponent;
