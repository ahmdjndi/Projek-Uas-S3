import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-student-portal',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './student-portal.component.html',
  styleUrls: ['./student-portal.component.css'],
})
export class StudentPortalComponent implements OnInit, OnDestroy {
  studentId = '';
  password = '';
  loginError = '';
  isAuthenticated = false;
  isSubmitting = false;
  private destroy$ = new Subject<void>();

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe((isAuth) => (this.isAuthenticated = isAuth));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onLogin(): void {
    this.loginError = '';
    if (!this.studentId || !this.password) {
      this.loginError = 'Harap isi ID dan Password';
      return;
    }
    this.isSubmitting = true;
    this.authService.login(this.studentId, this.password).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.loginError = res.success ? '' : res.message || 'Login gagal';
        if (res.success) {
          this.router.navigate(['/landing-admin']);
        }
      },
      error: () => {
        this.isSubmitting = false;
        this.loginError = 'Login gagal';
      },
    });
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }

  goAdminKurikulum(): void {
    this.router.navigate(['/admin/kurikulum']);
  }
  goAdminProdi(): void {
    this.router.navigate(['/admin/program-studi']);
  }
}
