using TaskManagerAPI.Models;

namespace TaskManagerAPI.Services
{
    public class TaskService : ITaskService
    {
        private readonly List<TaskItem> _tasks = new();

        public TaskService()
        {
            // Add some sample tasks
            _tasks.Add(new TaskItem 
            { 
                Id = Guid.NewGuid(), 
                Description = "Complete the task manager assignment", 
                IsCompleted = false 
            });
            _tasks.Add(new TaskItem 
            { 
                Id = Guid.NewGuid(), 
                Description = "Review the code implementation", 
                IsCompleted = true 
            });
        }

        public Task<IEnumerable<TaskItem>> GetAllTasksAsync()
        {
            return Task.FromResult<IEnumerable<TaskItem>>(_tasks);
        }

        public Task<TaskItem?> GetTaskByIdAsync(Guid id)
        {
            var task = _tasks.FirstOrDefault(t => t.Id == id);
            return Task.FromResult(task);
        }

        public Task<TaskItem> CreateTaskAsync(string description)
        {
            var newTask = new TaskItem
            {
                Id = Guid.NewGuid(),
                Description = description,
                IsCompleted = false
            };
            _tasks.Add(newTask);
            return Task.FromResult(newTask);
        }

        public Task<TaskItem?> UpdateTaskAsync(Guid id, TaskItem updatedTask)
        {
            var existingTask = _tasks.FirstOrDefault(t => t.Id == id);
            if (existingTask != null)
            {
                existingTask.Description = updatedTask.Description;
                existingTask.IsCompleted = updatedTask.IsCompleted;
                return Task.FromResult<TaskItem?>(existingTask);
            }
            return Task.FromResult<TaskItem?>(null);
        }

        public Task<bool> DeleteTaskAsync(Guid id)
        {
            var taskToRemove = _tasks.FirstOrDefault(t => t.Id == id);
            if (taskToRemove != null)
            {
                _tasks.Remove(taskToRemove);
                return Task.FromResult(true);
            }
            return Task.FromResult(false);
        }
    }
}
