/*
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

}
*/

// ========================================
// FOOTER COMPONENT
// ========================================

// src/app/components/footer/footer.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  template: `
    <footer class="bg-blue-950 text-white py-12">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-5 gap-8 mb-8">
          <div class="md:col-span-2">
            <div class="flex items-center mb-4">
              <div class=" p-2 rounded-lg">
                <img src="assets/images/plmj.png" alt="Polinema Logo" class="w-60 mb-2 px-4" />
              </div>
            </div>
            <p class="text-white mb-4 px-8">
              <strong>POLINEMA PSDKU LUMAJANG</strong><br>
              Jl. Lintas Timur,<br>
              Area Sawah/Kebun,<br>
              Jogotrunan, Kec. Lumajang,<br>
              Kabupaten Lumajang, Jawa Timur 67314
            </p>
          </div>
          <div>
            <h3 class="font-bold mb-4 text-lg">Tentang Kampus</h3>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/programs" class="text-gray-400 hover:text-white transition-colors">Tentang Polinema</a></li>
              <li><a routerLink="/admissions" class="text-gray-400 hover:text-white transition-colors">Visi Misi</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Truktur Organisasi</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">PMB</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Mahasiswa</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Alumni</a></li>
            </ul>
          </div>


          <div>
            <h3 class="font-bold mb-4 text-lg">Program Studi</h3>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Teknologi Informasi</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Teknologi Rekayasa Otomotif</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Teknologi Sipil</a></li>
              <li><a href="#" class="text-gray-400 hover:text-white transition-colors">Akuntansi</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-bold mb-4 text-lg">Contact</h3>
            <ul class="space-y-3 text-sm text-gray-400">
              <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
              <p class="text-white mb-2">
                <i class="fa-solid fa-phone mr-2 text-yellow-400"></i> (0334) 123456</p>
              <p class="text-white mb-2">
                <i class="fa-brands fa-instagram mr-2 text-yellow-400"></i> Jl. Lintas Timur, Lumajang</p>
              <p class="text-white mb-2">
                <i class="fa-brands fa-facebook mr-2 text-yellow-400"></i> Jl. Lintas Timur, Lumajang</p>
              <p class="text-white mb-2">
                <i class="fa-brands fa-twitter mr-2 text-yellow-400"></i> Jl. Lintas Timur, Lumajang</p>
              <p class="text-white mb-2">
                <i class="fa-solid fa-envelope mr-2 text-yellow-400"></i>tahu bulat</p>
            </ul>
          </div>
        </div>

        <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2025 Excellence University. All rights reserved.</p>
          <div class="flex gap-6 mt-4 md:mt-0">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" class="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  readonly GraduationCap = GraduationCap;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly MapPin = MapPin;
  readonly Facebook = Facebook;
  readonly Twitter = Twitter;
  readonly Instagram = Instagram;
  readonly Linkedin = Linkedin;
}
