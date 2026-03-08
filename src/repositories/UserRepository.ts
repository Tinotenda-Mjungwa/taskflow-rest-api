import db from '../config/database.ts';
import { User } from '../models/types.ts';

export class UserRepository {
  findByUsername(username: string): User | undefined {
    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    return stmt.get(username) as User | undefined;
  }

  findByEmail(email: string): User | undefined {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as User | undefined;
  }

  findById(id: number): User | undefined {
    const stmt = db.prepare('SELECT id, username, email, role FROM users WHERE id = ?');
    return stmt.get(id) as User | undefined;
  }

  save(user: User): number {
    const stmt = db.prepare(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)'
    );
    const result = stmt.run(user.username, user.email, user.password, user.role);
    return result.lastInsertRowid as number;
  }
}
