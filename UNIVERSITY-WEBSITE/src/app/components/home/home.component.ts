// ========================================
// HOME COMPONENT - TYPESCRIPT
// ========================================

import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import {
  LucideAngularModule,
  Users, BookOpen, Award, Globe, Star,
  Calendar, Eye, Clock, MapPin, ArrowRight,
  CheckCircle, Video, ChevronRight, TrendingUp, Target
} from 'lucide-angular';
import { ProgramService } from '../../services/program.service';
import { NewsService } from '../../services/news.service';
import { EventService } from '../../services/event.service';
import { Program } from '../../models/program.model';
import { News } from '../../models/news.model';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  // ========================================
  // ICONS
  // ========================================
  readonly Users = Users;
  readonly BookOpen = BookOpen;
  readonly Award = Award;
  readonly Globe = Globe;
  readonly Star = Star;
  readonly Calendar = Calendar;
  readonly Eye = Eye;
  readonly Clock = Clock;
  readonly MapPin = MapPin;
  readonly ArrowRight = ArrowRight;
  readonly CheckCircle = CheckCircle;
  readonly Video = Video;
  readonly ChevronRight = ChevronRight;
  readonly TrendingUp = TrendingUp;
  readonly Target = Target;

  // ========================================
  // DATA PROPERTIES
  // ========================================
  featuredPrograms: Program[] = [];
  news: News[] = [];
  events: Event[] = [];

  // ---- Prestasi Carousel ----
  prestasi = [
    { image: 'assets/images/bg.jpeg', title: 'Computer Science', subtitle: 'Bachelor of Science' },
    { image: 'assets/images/bg1.jpg', title: 'Business Administration', subtitle: 'Bachelor of Business Administration' },
    { image: 'assets/images/g1.jpg', title: 'Medicine', subtitle: 'Doctor of Medicine (MD)' },
    { image: 'assets/images/g2.jpg', title: 'Engineering', subtitle: 'Bachelor of Engineering' },
    { image: 'assets/images/g3.jpeg', title: 'Arts and Design', subtitle: 'Bachelor of Fine Arts' }
  ];

  currentIndex = 0;

  get visibleSlides() {
    const slides = [];
    const total = this.prestasi.length;
    for (let i = -1; i <= 1; i++) {
      const index = (this.currentIndex + i + total) % total;
      slides.push(this.prestasi[index]);
    }
    return slides;
  }

  get centerIndex() {
    return 1; // index tengah selalu 1
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.prestasi.length;
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.prestasi.length) % this.prestasi.length;
  }

  // ---- Statistik Kampus ----
  stats = [
    { icon: Users, value: '25,000+', label: 'Active Students', color: 'blue' },
    { icon: BookOpen, value: '200+', label: 'Programs Offered', color: 'green' },
    { icon: Award, value: '95%', label: 'Employment Rate', color: 'purple' },
    { icon: Globe, value: '80+', label: 'Countries Represented', color: 'orange' }
  ];

  // ---- Kenapa Memilih Kami ----
  whyChooseUs = [
    {
      icon: Award,
      title: 'World-Class Education',
      description: 'Learn from renowned faculty and industry experts with cutting-edge curriculum'
    },
    {
      icon: TrendingUp,
      title: 'Career Success',
      description: '95% employment rate with average starting salary of $75,000'
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Connect with 100,000+ alumni across 150 countries worldwide'
    },
    {
      icon: BookOpen,
      title: 'Research Excellence',
      description: '$150M+ annual research funding with state-of-the-art facilities'
    },
    {
      icon: Users,
      title: 'Diverse Community',
      description: 'Students from 80+ countries creating a rich multicultural environment'
    },
    {
      icon: Target,
      title: 'Innovation Hub',
      description: 'Access to incubators, startup funding, and entrepreneurship programs'
    }
  ];

  // ========================================
  // CONSTRUCTOR & LIFECYCLE HOOKS
  // ========================================
  private destroy$ = new Subject<void>();

  constructor(
    private programService: ProgramService,
    private newsService: NewsService,
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    // Load featured programs (first 3)
    this.programService.getPrograms()
      .pipe(takeUntil(this.destroy$))
      .subscribe((programs: Program[]) => {
        this.featuredPrograms = programs.slice(0, 3);
      });

    // Load latest news (first 3)
    this.newsService.getNews()
      .pipe(takeUntil(this.destroy$))
      .subscribe((news: News[]) => {
        this.news = news.slice(0, 3);
      });

    // Load upcoming events (first 4)
    this.eventService.getEvents()
      .pipe(takeUntil(this.destroy$))
      .subscribe((events: Event[]) => {
        this.events = events.slice(0, 4);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ========================================
  // HELPER FUNCTIONS
  // ========================================
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  getEventDay(dateString: string): number {
    return new Date(dateString).getDate();
  }

  getEventMonth(dateString: string): string {
    return new Date(dateString).toLocaleString('default', { month: 'short' });
  }

  formatNumber(num: number): string {
    return num.toLocaleString();
  }
}
