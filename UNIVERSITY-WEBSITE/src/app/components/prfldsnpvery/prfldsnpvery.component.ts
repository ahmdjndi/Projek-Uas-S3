// src/app/components/job-list/job-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';         // <--- tambahkan
import {
  LucideAngularModule,
  Target, Eye, MapPin, Globe, BookOpen
} from 'lucide-angular';

@Component({
  selector: 'prfldsnpvery',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule], // <--- RouterLink masuk sini
  templateUrl: './prfldsnpvery.component.html',
  styleUrls: ['./prfldsnpvery.component.css']
})
export class PrfldsnpveryComponent {
  // ... isi tetap sama
}
