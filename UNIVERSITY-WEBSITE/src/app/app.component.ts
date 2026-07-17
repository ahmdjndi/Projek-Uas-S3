/*
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'university-website';
}
  */
import {
  Component,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { NotificationComponent } from './components/notification/notification.component';
import { Subject, filter, takeUntil } from 'rxjs';
import AOS from 'aos';
import 'aos/dist/aos.css';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    HeaderComponent,
    FooterComponent,
    NotificationComponent,
  ],
  template: `
    <div class="min-h-screen bg-white">
      <app-notification></app-notification>
      <app-header *ngIf="!hideChrome"></app-header>
      <main>
        <router-outlet></router-outlet>
      </main>
      <app-footer *ngIf="!hideChrome"></app-footer>
    </div>
  `,
  styles: [],
})

export class AppComponent implements AfterViewInit, OnInit, OnDestroy {
  hideChrome = false;
  private destroy$ = new Subject<void>();

  private readonly hideOn: string[] = ['/portal', '/landing-admin'];

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.updateChrome(this.router.url);
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((e) => this.updateChrome(e.urlAfterRedirects));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 1000,
        once: true,
      });
    }
  }

  private updateChrome(url: string): void {
    this.hideChrome = this.hideOn.some((p) => url.startsWith(p));
  }
}
