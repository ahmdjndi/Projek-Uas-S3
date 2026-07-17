import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProgramsComponent } from './components/programs/programs.component';
import { AdmissionsComponent } from './components/admissions/admissions.component';
import { ResearchComponent } from './components/research/research.component';
import { SaprasComponent } from './components/sapras/sapras.component';
import { StudentPortalComponent } from './components/student-portal/student-portal.component';
import { ProdiComponent } from './components/prodi/prodi.component';
import { ProdiTiComponent } from './components/proditi/proditi.component';
import { ProdiTsComponent } from './components/prodits/prodits.component'; // Menambahkan ini
import { ProdiTroComponent } from './components/proditro/proditro.component'; // Menambahkan ini
import { ProdiAkComponent } from './components/prodiak/prodiak.component'; // Menambahkan ini
import { JoblistComponent } from './components/job-list/job-list.component';
import { JobDetailComponent } from './components/job-detail/job-detail.component';
import { LandingAdminComponent } from './components/landing-admin/landing-admin.component';
import { KurikulumComponent } from './components/kurikulum/kurikulum.component';
import { KurikulumProdiComponent } from './components/kurikulum/kurikulum-prodi.component';
import { StrukorComponent } from './components/strukor/strukor.component'; // Menambahkan ini
import { DosenpComponent } from './components/dsnp/dsnp.component'; // Menambahkan ini
import { DosenTiComponent } from './components/dsnti/dsnti.component'; // Menambahkan ini
import { DosenTsComponent } from './components/dsnts/dsnts.component'; // Menambahkan ini
import { DosenTroComponent } from './components/dsntro/dsntro.component'; // Menambahkan ini
import { DosenAkComponent } from './components/dsnak/dsnak.component'; // Menambahkan ini
import { PrfldsnbvioComponent } from './components/prfldsnbvio/prfldsnbvio.component'; // Menambahkan ini
import { PrfldsnbingComponent } from './components/prfldsnbing/prfldsnbing.component'; // Menambahkan ini
import { PrfldsnpveryComponent } from './components/prfldsnpvery/prfldsnpvery.component'; // Menambahkan ini
import { PrfldsnpgunComponent } from './components/prfldsnpgun/prfldsnpgun.component'; // Menambahkan ini

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'programs', component: ProgramsComponent },
  { path: 'programs/:id', component: ProgramsComponent },
  { path: 'admissions', component: AdmissionsComponent },
  { path: 'research', component: ResearchComponent },
  { path: 'sapras', component: SaprasComponent },
  { path: 'portal', component: StudentPortalComponent },
  { path: 'prodi', component: ProdiComponent },
  { path: 'proditi', component: ProdiTiComponent },
  { path: 'prodits', component: ProdiTsComponent }, // Menambahkan ini
  { path: 'proditro', component: ProdiTroComponent }, // Menambahkan ini
  { path: 'prodiak', component: ProdiAkComponent }, // Menambahkan ini
  { path: 'job-list', component: JoblistComponent },
  { path: 'job-detail', component: JobDetailComponent },
  { path: 'strukor', component: StrukorComponent }, // Menambahkan  ini
  { path: 'dsnp', component: DosenpComponent }, // Menambahkan  ini
  { path: 'dsnti', component: DosenTiComponent }, // Menambahkan  ini
  { path: 'dsnts', component: DosenTsComponent }, // Menambahkan  ini
  { path: 'dsntro', component: DosenTroComponent }, // Menambahkan  ini
  { path: 'dsnak', component: DosenAkComponent }, // Menambahkan  ini
  { path: 'prfldsnbvio', component: PrfldsnbvioComponent }, // Menambahkan  ini
  { path: 'prfldsnbing', component: PrfldsnbingComponent }, // Menambahkan  ini
  { path: 'prfldsnpvery', component: PrfldsnpveryComponent }, // Menambahkan  ini
  { path: 'prfldsnpgun', component: PrfldsnpgunComponent }, // Menambahkan  ini

  { path: 'landing-admin', component: LandingAdminComponent },

  // ✅ KURIKULUM ROUTES - DUA VERSI (PILIH SALAH SATU)

  // VERSI 1: Simple (Semua di satu komponen)
  { path: 'kurikulum', component: KurikulumComponent },
  { path: 'kurikulum/prodi/:idProdi', component: KurikulumProdiComponent },

  // VERSI 2: Terpisah (Jika mau bikin komponen detail terpisah)
  // { path: 'kurikulum', component: KurikulumComponent },
  // { path: 'kurikulum/:prodi', component: KurikulumDetailComponent },

  // 🔐 ROUTE ADMIN

  { path: '**', redirectTo: '' },
];
