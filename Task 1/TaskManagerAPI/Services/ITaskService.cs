using TaskManagerAPI.Models;

namespace TaskManagerAPI.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskItem>> GetAllTasksAsync();
        Task<TaskItem?> GetTaskByIdAsync(Guid id);
        Task<TaskItem> CreateTaskAsync(string description);
        Task<TaskItem?> UpdateTaskAsync(Guid id, TaskItem updatedTask);
        Task<bool> DeleteTaskAsync(Guid id);
    }
}
