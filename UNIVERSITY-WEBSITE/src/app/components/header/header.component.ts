/*
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}
*/
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // <-- tambahkan ini
import {
  LucideAngularModule,
  GraduationCap,
  Menu,
  X,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, LucideAngularModule], // <-- tambahkan FormsModule di sini
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  mobileMenuOpen = false;
  searchQuery: string = '';

  readonly GraduationCap = GraduationCap;
  readonly Menu = Menu;
  readonly X = X;
  readonly Mail = Mail;
  readonly Phone = Phone;
  readonly Facebook = Facebook;
  readonly Twitter = Twitter;
  readonly Instagram = Instagram;
  readonly Linkedin = Linkedin;

  navigation = [
    { name: 'Home', path: '/' },
    { name: 'Tentang Polinema', path: '/programs' },
    { name: 'Layanan', path: '/admissions' },
    { name: 'Kontak', path: '/research' },
    { name: 'Sarana Dan Prasarana', path: '/about' }
  ];

  // dropdown
  programsDropdown = [
    { name: 'Programs', path: '/programs' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Research', path: '/research' },
    { name: 'Prodi', path: '/prodi' },
    { name: 'News & Events', path: '/news-events' },
    { name: 'About', path: '/about' }
  ];

  constructor(private router: Router) {}

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  onSearch(): void {
    const trimmed = this.searchQuery.trim();
    if (trimmed) {
      this.router.navigate(['/search'], { queryParams: { q: trimmed } });
    }
  }
}
