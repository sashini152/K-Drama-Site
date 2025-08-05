import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'moderator';
  avatar?: string;
  favoriteGenres?: string[];
  watchlist?: number[];
  reviews?: number[];
}

export interface LoginResponse {
  user: User;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;

  constructor() {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    if (email === 'admin@kdrama.com' && password === 'password123') {
      const mockUser: User = {
        id: 1,
        email: 'admin@kdrama.com',
        name: 'Admin User',
        role: 'admin',
        avatar: 'https://via.placeholder.com/150/FF6B6B/FFFFFF?text=Admin',
        favoriteGenres: ['Romance', 'Thriller', 'Historical'],
        watchlist: [1, 3, 5],
        reviews: [1, 2, 3]
      };

      return of({
        user: mockUser,
        token: 'mock-admin-token'
      }).pipe(
        delay(1000),
        tap(response => {
          this.currentUser = response.user;
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          localStorage.setItem('token', response.token);
        })
      );
    } else if (email === 'user@kdrama.com' && password === 'password123') {
      const mockUser: User = {
        id: 2,
        email: 'user@kdrama.com',
        name: 'Regular User',
        role: 'user',
        avatar: 'https://via.placeholder.com/150/4ECDC4/FFFFFF?text=User',
        favoriteGenres: ['Romance', 'Comedy', 'Drama'],
        watchlist: [2, 4, 6],
        reviews: [4, 5]
      };

      return of({
        user: mockUser,
        token: 'mock-user-token'
      }).pipe(
        delay(1000),
        tap(response => {
          this.currentUser = response.user;
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          localStorage.setItem('token', response.token);
        })
      );
    } else {
      return throwError(() => new Error('Invalid email or password'));
    }
  }

  register(email: string, password: string, name: string): Observable<LoginResponse> {
    const mockUser: User = {
      id: Date.now(),
      email: email,
      name: name,
      role: 'user',
      avatar: 'https://via.placeholder.com/150/45B7D1/FFFFFF?text=New',
      favoriteGenres: ['Romance', 'Drama'],
      watchlist: [],
      reviews: []
    };

    return of({
      user: mockUser,
      token: 'mock-new-user-token'
    }).pipe(
      delay(1000),
      tap(response => {
        this.currentUser = response.user;
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        localStorage.setItem('token', response.token);
      })
    );
  }

  logout(): void {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  updateProfile(userData: Partial<User>): Observable<User> {
    if (!this.currentUser) {
      return throwError(() => new Error('No user logged in'));
    }

    const updatedUser = { ...this.currentUser, ...userData };
    
    return of(updatedUser).pipe(
      delay(500),
      tap(user => {
        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
      })
    );
  }
} 