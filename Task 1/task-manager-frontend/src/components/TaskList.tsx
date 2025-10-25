import React from 'react';
import { TaskItem } from '../types/TaskItem';
import TaskItemComponent from './TaskItemComponent';

interface TaskListProps {
  tasks: TaskItem[];
  onTaskUpdated: (task: TaskItem) => void;
  onTaskDeleted: (taskId: string) => void;
}

const TaskList = ({ tasks, onTaskUpdated, onTaskDeleted }: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center text-muted py-4">
        <p>No tasks yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task: TaskItem) => (
        <TaskItemComponent
          key={task.id}
          task={task}
          onTaskUpdated={onTaskUpdated}
          onTaskDeleted={onTaskDeleted}
        />
      ))}
    </div>
  );
};

export default TaskList;
