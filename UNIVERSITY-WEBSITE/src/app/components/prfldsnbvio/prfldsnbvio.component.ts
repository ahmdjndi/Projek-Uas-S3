// src/app/components/job-list/job-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';         // <--- tambahkan
import {
  LucideAngularModule,
  Target, Eye, MapPin, Globe, BookOpen
} from 'lucide-angular';

@Component({
  selector: 'prfldsnbvio',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule], // <--- RouterLink masuk sini
  templateUrl: './prfldsnbvio.component.html',
  styleUrls: ['./prfldsnbvio.component.css']
})
export class PrfldsnbvioComponent {
  // ... isi tetap sama
}
