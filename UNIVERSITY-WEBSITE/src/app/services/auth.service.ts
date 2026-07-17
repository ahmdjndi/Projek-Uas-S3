import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { Student } from '../models/student.model';
import { environment } from '../../environment/environment';

export interface LoginResponse {
  success: boolean;
  token?: string;
  user?: any;
  role?: string;
  message?: string;
}

export interface User {
  id?: number;
  username: string;
  email: string;
  role: string;
  nama?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = `${environment.apiUrl}/auth`;

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private currentStudentSubject = new BehaviorSubject<Student | null>(null);
  public currentStudent$ = this.currentStudentSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private userRoleSubject = new BehaviorSubject<string>('');
  public userRole$ = this.userRoleSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.checkAuthStatus();
  }

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private checkAuthStatus(): void {
    if (!this.isBrowser()) return;
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    const role = localStorage.getItem('role') || '';
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.isAuthenticatedSubject.next(true);
        this.currentUserSubject.next(user);
        this.userRoleSubject.next(role);
      } catch {
        this.clearAuthData();
      }
    }
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/login`, { username, password })
      .pipe(
        tap((response) => {
          if (response.success && response.token && this.isBrowser()) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            localStorage.setItem('role', response.role || 'USER');
            this.isAuthenticatedSubject.next(true);
            this.currentUserSubject.next(response.user);
            this.userRoleSubject.next(response.role || 'USER');
          }
        }),
        catchError(() =>
          of({
            success: false,
            message: 'Login gagal. Periksa username/password.',
          })
        )
      );
  }

  logout(): void {
    this.clearAuthData();
    this.router.navigate(['/login']);
  }

  private clearAuthData(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');
    }
    this.isAuthenticatedSubject.next(false);
    this.currentStudentSubject.next(null);
    this.currentUserSubject.next(null);
    this.userRoleSubject.next('');
  }

  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.value;
  }
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
  getCurrentRole(): string {
    return this.userRoleSubject.value;
  }
  getToken(): string | null {
    return this.isBrowser() ? localStorage.getItem('token') : null;
  }
  isAdmin(): boolean {
    return this.getCurrentRole() === 'ADMIN';
  }
}
