// src/app/components/job-list/job-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';         // <--- tambahkan
import {
  LucideAngularModule,
  Target, Eye, MapPin, Globe, BookOpen
} from 'lucide-angular';

@Component({
  selector: 'prodi',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule], // <--- RouterLink masuk sini
  templateUrl: './prodi.component.html',
  styleUrls: ['./prodi.component.css']
})
export class ProdiComponent {
  // ... isi tetap sama
}
