// src/app/components/job-list/job-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';         // <--- tambahkan
import { 
  LucideAngularModule, 
  Target, Eye, MapPin, Globe, BookOpen 
} from 'lucide-angular';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule], // <--- RouterLink masuk sini
  templateUrl: './job-list.component.html',
  styleUrls: ['./job-list.component.css']
})
export class JoblistComponent {
  // ... isi tetap sama
}
