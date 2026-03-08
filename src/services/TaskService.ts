import { TaskRepository, TaskFilter } from '../repositories/TaskRepository.ts';
import { Task, TaskStatus } from '../models/types.ts';
import { ApiError } from '../exceptions/ApiError.ts';

export class TaskService {
  private taskRepository = new TaskRepository();

  getAllTasks(userId: number, filter: TaskFilter) {
    return this.taskRepository.findAll(userId, filter);
  }

  getTaskById(id: number, userId: number) {
    const task = this.taskRepository.findById(id, userId);
    if (!task) {
      throw ApiError.notFound('Task not found');
    }
    return task;
  }

  createTask(taskData: any, userId: number) {
    const newTask: Task = {
      title: taskData.title,
      description: taskData.description,
      status: taskData.status || TaskStatus.PENDING,
      priority: taskData.priority || 'MEDIUM',
      dueDate: taskData.dueDate,
      userId
    };

    const id = this.taskRepository.save(newTask);
    return { ...newTask, id };
  }

  updateTask(id: number, userId: number, taskData: any) {
    const updated = this.taskRepository.update(id, userId, taskData);
    if (!updated) {
      throw ApiError.notFound('Task not found or no changes made');
    }
    return this.getTaskById(id, userId);
  }

  deleteTask(id: number, userId: number) {
    const deleted = this.taskRepository.delete(id, userId);
    if (!deleted) {
      throw ApiError.notFound('Task not found');
    }
    return { message: 'Task deleted successfully' };
  }

  completeTask(id: number, userId: number) {
    return this.updateTask(id, userId, { status: TaskStatus.COMPLETED });
  }
}
