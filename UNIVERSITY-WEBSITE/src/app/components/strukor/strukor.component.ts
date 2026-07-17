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
  templateUrl: './strukor.component.html',
  styleUrls: ['./strukor.component.css']
})
export class StrukorComponent {
  gambarAktif: string = 'assets/images/OTK.jpeg';

  // Fungsi untuk mengubah gambar
  setGambar(namaFile: string) {
    // Gunakan parameter 'namaFile' agar fungsi ini bisa digunakan berkali-kali
    this.gambarAktif = `assets/images/${namaFile}`;
  }
}
