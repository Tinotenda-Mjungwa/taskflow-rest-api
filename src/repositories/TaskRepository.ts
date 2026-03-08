import db from '../config/database.ts';
import { Task, TaskStatus, TaskPriority } from '../models/types.ts';

export interface TaskFilter {
  status?: TaskStatus;
  priority?: TaskPriority;
  search?: string;
  sortBy?: string;
  order?: 'ASC' | 'DESC';
  limit: number;
  offset: number;
}

export class TaskRepository {
  findAll(userId: number, filter: TaskFilter): { tasks: Task[], total: number } {
    let query = 'SELECT * FROM tasks WHERE userId = ?';
    let countQuery = 'SELECT COUNT(*) as total FROM tasks WHERE userId = ?';
    const params: any[] = [userId];

    if (filter.status) {
      query += ' AND status = ?';
      countQuery += ' AND status = ?';
      params.push(filter.status);
    }

    if (filter.priority) {
      query += ' AND priority = ?';
      countQuery += ' AND priority = ?';
      params.push(filter.priority);
    }

    if (filter.search) {
      query += ' AND title LIKE ?';
      countQuery += ' AND title LIKE ?';
      params.push(`%${filter.search}%`);
    }

    const total = (db.prepare(countQuery).get(...params) as any).total;

    if (filter.sortBy) {
      const order = filter.order || 'ASC';
      query += ` ORDER BY ${filter.sortBy} ${order}`;
    } else {
      query += ' ORDER BY createdAt DESC';
    }

    query += ' LIMIT ? OFFSET ?';
    params.push(filter.limit, filter.offset);

    const tasks = db.prepare(query).all(...params) as Task[];
    return { tasks, total };
  }

  findById(id: number, userId: number): Task | undefined {
    const stmt = db.prepare('SELECT * FROM tasks WHERE id = ? AND userId = ?');
    return stmt.get(id, userId) as Task | undefined;
  }

  save(task: Task): number {
    const stmt = db.prepare(
      'INSERT INTO tasks (title, description, status, priority, dueDate, userId) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const result = stmt.run(
      task.title,
      task.description,
      task.status,
      task.priority,
      task.dueDate,
      task.userId
    );
    return result.lastInsertRowid as number;
  }

  update(id: number, userId: number, task: Partial<Task>): boolean {
    const fields = Object.keys(task).filter(k => k !== 'id' && k !== 'userId');
    if (fields.length === 0) return false;

    const setClause = fields.map(f => `${f} = ?`).join(', ');
    const params = fields.map(f => (task as any)[f]);
    params.push(id, userId);

    const stmt = db.prepare(`UPDATE tasks SET ${setClause}, updatedAt = CURRENT_TIMESTAMP WHERE id = ? AND userId = ?`);
    const result = stmt.run(...params);
    return result.changes > 0;
  }

  delete(id: number, userId: number): boolean {
    const stmt = db.prepare('DELETE FROM tasks WHERE id = ? AND userId = ?');
    const result = stmt.run(id, userId);
    return result.changes > 0;
  }
}
