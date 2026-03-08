import { Response, NextFunction } from 'express';
import { TaskService } from '../services/TaskService.ts';
import { AuthRequest } from '../middleware/authMiddleware.ts';
import { TaskStatus, TaskPriority } from '../models/types.ts';

export class TaskController {
  private taskService = new TaskService();

  getAll = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const offset = (page - 1) * limit;

      const filter = {
        status: req.query.status as TaskStatus,
        priority: req.query.priority as TaskPriority,
        search: req.query.search as string,
        sortBy: req.query.sortBy as string,
        order: (req.query.order as 'ASC' | 'DESC') || 'DESC',
        limit,
        offset
      };

      const result = this.taskService.getAllTasks(userId, filter);
      res.json({
        data: result.tasks,
        pagination: {
          total: result.total,
          page,
          limit,
          totalPages: Math.ceil(result.total / limit)
        }
      });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const id = parseInt(req.params.id);
      const task = this.taskService.getTaskById(id, userId);
      res.json(task);
    } catch (error) {
      next(error);
    }
  };

  create = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const task = this.taskService.createTask(req.body, userId);
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  };

  update = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const id = parseInt(req.params.id);
      const task = this.taskService.updateTask(id, userId, req.body);
      res.json(task);
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const id = parseInt(req.params.id);
      const result = this.taskService.deleteTask(id, userId);
      res.json(result);
    } catch (error) {
      next(error);
    }
  };

  complete = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const id = parseInt(req.params.id);
      const task = this.taskService.completeTask(id, userId);
      res.json(task);
    } catch (error) {
      next(error);
    }
  };
}
