import bcrypt from 'bcryptjs';
import { db } from './db';
import { User } from '@/types';

const AUTH_KEY = 'fitintel_auth';

export interface AuthSession {
  userId: string;
  email: string;
  expiresAt: number;
}

export const authService = {
  async register(
    email: string,
    password: string,
    userData: Omit<User, 'id' | 'email' | 'passwordHash' | 'createdAt' | 'updatedAt'>
  ): Promise<User> {
    const existing = await db.users.where('email').equals(email).first();
    if (existing) throw new Error('User already exists');

    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = {
      id: crypto.randomUUID(),
      email,
      passwordHash,
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.users.add(user);
    this.setSession(user);
    return user;
  },

  async login(email: string, password: string): Promise<User> {
    const user = await db.users.where('email').equals(email).first();
    if (!user) throw new Error('Invalid credentials');

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new Error('Invalid credentials');

    this.setSession(user);
    return user;
  },

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_KEY);
    }
  },

  setSession(user: User) {
    if (typeof window !== 'undefined') {
      const session: AuthSession = {
        userId: user.id,
        email: user.email,
        expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000,
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    }
  },

  getSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(AUTH_KEY);
    if (!data) return null;

    const session: AuthSession = JSON.parse(data);
    if (session.expiresAt < Date.now()) {
      this.logout();
      return null;
    }
    return session;
  },

  async getCurrentUser(): Promise<User | null> {
    const session = this.getSession();
    if (!session) return null;
    return await db.users.get(session.userId) || null;
  },

  isAuthenticated(): boolean {
    return this.getSession() !== null;
  },
};
