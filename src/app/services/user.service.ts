import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface CreateUserData {
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'admin',
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-20'
    },
    {
      id: 3,
      name: 'Mike Wilson',
      email: 'mike.wilson@example.com',
      role: 'user',
      status: 'inactive',
      createdAt: '2024-01-25'
    },
    {
      id: 4,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      role: 'admin',
      status: 'active',
      createdAt: '2024-02-01'
    },
    {
      id: 5,
      name: 'David Brown',
      email: 'david.brown@example.com',
      role: 'user',
      status: 'active',
      createdAt: '2024-02-05'
    }
  ];

  constructor() {}

  getUsers(): Observable<User[]> {
    return of([...this.users]).pipe(delay(500)); // Simulate API delay
  }

  getUserById(id: number): Observable<User | undefined> {
    const user = this.users.find(u => u.id === id);
    return of(user).pipe(delay(300));
  }

  createUser(userData: CreateUserData): Observable<User> {
    const newUser: User = {
      id: Math.max(...this.users.map(u => u.id)) + 1,
      ...userData,
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    this.users.push(newUser);
    return of(newUser).pipe(delay(500));
  }

  updateUser(id: number, userData: Partial<CreateUserData>): Observable<User> {
    const userIndex = this.users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
      this.users[userIndex] = { ...this.users[userIndex], ...userData };
      return of(this.users[userIndex]).pipe(delay(500));
    }
    throw new Error('User not found');
  }

  deleteUser(id: number): Observable<void> {
    const userIndex = this.users.findIndex(u => u.id === id);
    if (userIndex !== -1) {
      this.users.splice(userIndex, 1);
      return of(void 0).pipe(delay(300));
    }
    throw new Error('User not found');
  }

  searchUsers(query: string): Observable<User[]> {
    const filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase()) ||
      user.role.toLowerCase().includes(query.toLowerCase())
    );
    return of(filteredUsers).pipe(delay(200));
  }

  getUsersByRole(role: string): Observable<User[]> {
    const filteredUsers = this.users.filter(user => user.role === role);
    return of(filteredUsers).pipe(delay(300));
  }

  getUsersByStatus(status: 'active' | 'inactive'): Observable<User[]> {
    const filteredUsers = this.users.filter(user => user.status === status);
    return of(filteredUsers).pipe(delay(300));
  }
} 