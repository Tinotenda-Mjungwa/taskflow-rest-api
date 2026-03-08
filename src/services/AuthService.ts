import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/UserRepository.ts';
import { ApiError } from '../exceptions/ApiError.ts';
import { User } from '../models/types.ts';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export class AuthService {
  private userRepository = new UserRepository();

  async register(userData: any) {
    const existingUser = this.userRepository.findByUsername(userData.username) || 
                         this.userRepository.findByEmail(userData.email);
    
    if (existingUser) {
      throw ApiError.badRequest('Username or Email already exists');
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser: User = {
      username: userData.username,
      email: userData.email,
      password: hashedPassword,
      role: 'USER'
    };

    const id = this.userRepository.save(newUser);
    return { id, username: newUser.username, email: newUser.email };
  }

  async login(credentials: any) {
    const user = this.userRepository.findByUsername(credentials.username);
    if (!user || !user.password) {
      throw ApiError.unauthorized('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(credentials.password, user.password);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid credentials');
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return { token, user: { id: user.id, username: user.username, role: user.role } };
  }
}
