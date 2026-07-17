import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { KurikulumService } from '../../services/kurikulum.service';
import { Kurikulum } from '../../models/kurikulum.model';
import { Prodi } from '../../models/prodi.model';

interface Slide {
  image: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-kurikulum',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kurikulum.component.html',
  styleUrls: ['./kurikulum.component.css'],
})
export class KurikulumComponent implements OnInit, AfterViewInit, OnDestroy {
  slides: Slide[] = [
    {
      image: 'assets/images/g1.jpg',
      title: 'KURIKULUM',
      description: '',
    },
    {
      image: 'assets/images/g3.jpeg',
      title: 'Berkelanjutan',
      description: 'Kurikulum adaptif untuk karir di masa mendatang.”.',
    },

    {
      image: 'assets/images/g2.jpg',
      title: 'Fokus Prodi',
      description: 'Pilih prodi → lihat kurikulum → unduh dokumen.',
    },
  ];

  activeSlide = 0;
  private slideTimer: any;

  prodiList: Prodi[] = [];
  kurikulumList: Kurikulum[] = [];
  @ViewChildren('revealCard') cards!: QueryList<ElementRef<HTMLElement>>;
  visibleCards: boolean[] = [];
  private observer?: IntersectionObserver;

  constructor(private service: KurikulumService, private router: Router) {}

  ngOnInit(): void {
    this.loadProdi();
    this.loadKurikulum();
    this.startAutoSlide();
  }

  ngAfterViewInit(): void {
    this.setupObserver();
    this.cards.changes.subscribe(() => this.setupObserver());
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.observer?.disconnect();
  }

  private startAutoSlide(): void {
    this.clearTimer();
    this.slideTimer = setInterval(() => this.nextSlide(), 2000);
  }

  private clearTimer(): void {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
      this.slideTimer = null;
    }
  }

  nextSlide(): void {
    this.activeSlide = (this.activeSlide + 1) % this.slides.length;
  }

  prevSlide(): void {
    this.activeSlide =
      (this.activeSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number): void {
    this.activeSlide = index;
    this.startAutoSlide();
  }

  loadProdi(): void {
    this.service.getProdi().subscribe((res) => {
      this.prodiList = (res || []).slice(0, 4);
      this.visibleCards = new Array(this.prodiList.length).fill(false);
      setTimeout(() => this.setupObserver(), 0);
    });
  }

  loadKurikulum(): void {
    this.service.getKurikulum().subscribe((res) => {
      this.kurikulumList = res || [];
    });
  }

  openDetail(prodiId: number): void {
    this.router.navigate(['/kurikulum/prodi', prodiId]);
  }

  getProdiLevel(nama?: string): string {
    if (!nama) return '';
    const match = nama.match(/^(D\\d)\\s+(.*)$/i);
    return match ? match[1].toUpperCase() : '';
  }

  displayProdiName(nama?: string): string {
    if (!nama) return '';
    const lower = nama.toLowerCase();
    if (lower.includes('teknologi rekayasa otomotif')) {
      return 'D4Teknik rekayasa otomotif';
    }
    return nama;
  }

  getProdiLines(nama?: string): string[] {
    if (!nama) return [];
    const match = nama.match(/^(D\\d)\\s+(.*)$/i);
    const rest = match ? match[2] : nama;
    return rest
      .split(' ')
      .map((w) => w.trim().toUpperCase())
      .filter(Boolean);
  }

  private setupObserver(): void {
    this.observer?.disconnect();
    if (!this.cards) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number((entry.target as HTMLElement).dataset['idx']);
          if (
            Number.isNaN(idx) ||
            idx < 0 ||
            idx >= this.visibleCards.length
          )
            return;
          const isVisible = entry.isIntersecting;
          this.visibleCards[idx] = isVisible;
        });
      },
      {
        threshold: 0.25,
        rootMargin: '0px 0px -12% 0px',
      }
    );

    this.cards.forEach((card, index) => {
      card.nativeElement.dataset['idx'] = String(index);
      this.observer?.observe(card.nativeElement);
    });
  }
}
