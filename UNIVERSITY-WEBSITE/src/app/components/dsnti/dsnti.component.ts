// src/app/components/job-list/job-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';         // <--- tambahkan
import {
  LucideAngularModule,
  Target, Eye, MapPin, Globe, BookOpen
} from 'lucide-angular';

@Component({
  selector: 'dosenti',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule], // <--- RouterLink masuk sini
  templateUrl: './dsnti.component.html',
  styleUrls: ['./dsnti.component.css']
})
export class DosenTiComponent {
  // ... isi tetap sama
}
