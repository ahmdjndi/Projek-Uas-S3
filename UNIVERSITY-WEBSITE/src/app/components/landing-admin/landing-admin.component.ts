// cspell:disable-file
import { CommonModule } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { KurikulumService } from '../../services/kurikulum.service';
import { Kurikulum } from '../../models/kurikulum.model';
import { Prodi } from '../../models/prodi.model';
import { environment } from '../../../environment/environment';
import { Observable, catchError, map, of } from 'rxjs';

interface MenuItem {
  label: string;
  icon: string;
  view?: 'dashboard' | 'data';
  active?: boolean;
  badge?: string | number;
}

interface MenuSection {
  key: string;
  label: string;
  items: MenuItem[];
}

interface StatItem {
  key: string;
  title: string;
  icon: string;
  value: number | string;
  bg: string;
  iconImg?: string;
  faClass?: string;
}

type StatusKurikulum = 'Aktif' | 'Tidak aktif';

interface KurikulumRow extends Kurikulum {
  status?: StatusKurikulum;
}

@Component({
  selector: 'app-landing-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './landing-admin.component.html',
  styleUrls: ['./landing-admin.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class LandingAdminComponent implements OnInit {
  // Status UI sederhana: buka/tutup sidebar dan toggle dark mode
  sidebarOpen = true;
  isDark = false;
  activeView: 'dashboard' | 'data' = 'dashboard';

  // Data menu sesuai grup pada sidebar
  menuSections: MenuSection[] = [
    {
      key: 'analytics',
      label: 'ANALYTICS',
      items: [
        // Ikon disesuaikan dengan referensi (home + chart bar)
        { label: 'Dashboard', icon: 'home-outline', view: 'dashboard' },
        { label: 'Data', icon: 'stats-chart-outline', view: 'data' },
      ],
    },
  ];

  // Data stat cards; semua biru seragam mengikuti warna sidebar
  stats: StatItem[] = [
    {
      key: 'prodi',
      title: 'Program Studi',
      icon: 'school-outline',
      value: 0,
      bg: '#ffffff',
      faClass: 'fa-solid fa-graduation-cap',
    },
    {
      key: 'kurikulum',
      title: 'Kurikulum',
      icon: 'calendar-outline',
      value: 0,
      bg: '#ffffff',
      faClass: 'fa-solid fa-clipboard-list',
    },
    {
      key: 'visitors',
      title: 'Pengunjung Hari Ini',
      icon: 'people-outline',
      value: 0,
      bg: '#ffffff',
      faClass: 'fa-solid fa-users',
    },
    {
      key: 'notifications',
      title: 'Notifications',
      icon: 'mail-unread-outline',
      value: 0,
      bg: '#ffffff',
      faClass: 'fa-solid fa-bell',
    },
  ];

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private kurikulumService: KurikulumService
  ) {}
  // ---- State Kelola Kurikulum (workspace 2) ----
  kurikulumList: KurikulumRow[] = [];
  filteredList: KurikulumRow[] = [];
  pagedList: KurikulumRow[] = [];
  prodiList: Prodi[] = [];
  searchTerm = '';
  selectedStatus: 'all' | 'Aktif' | 'Tidak aktif' = 'all';
  selectedProdiId: number | null = null;
  page = 1;
  pageSize = 4;
  totalPages = 1;
  modalOpen = false;
  editing = false;
  errorMsg = '';
  form!: FormGroup;
  selectedFile: File | null = null;
  private previewObjectUrl: string | null = null;

  ngOnInit(): void {
    this.initForm();
    this.loadProdi();
    this.loadKurikulum();
    this.setDummyVisitors();
  }

  // Aksi UI
  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleDarkMode(): void {
    this.isDark = !this.isDark;
  }

  goStudentPortal(): void {
    this.router.navigateByUrl('/portal');
  }

  setView(view: 'dashboard' | 'data'): void {
    this.activeView = view;
  }

  // ---- CRUD Kurikulum (in-place di landing-admin) ----
  private initForm(): void {
    this.form = this.fb.group({
      idKurikulum: [''],
      namaKurikulum: ['', Validators.required],
      idProdi: [null as number | null, Validators.required],
      file: [''],
      status: ['Aktif' as StatusKurikulum, Validators.required],
    });
  }

  private loadProdi(): void {
    this.kurikulumService.getProdi().subscribe({
      next: (res) => {
        this.prodiList = res || [];
        this.updateStatValue('prodi', this.prodiList.length);
      },
      error: () => {
        this.prodiList = [];
        this.updateStatValue('prodi', 0);
      },
    });
  }

  private loadKurikulum(): void {
    this.kurikulumService.getKurikulum().subscribe({
      next: (res) => {
        this.kurikulumList = (res || []).map((k) => ({
          ...k,
          idProdi: typeof k.idProdi === 'string' ? Number(k.idProdi) : k.idProdi,
          status: (k as any).status || 'Aktif',
        }));
        this.updateStatValue('kurikulum', this.kurikulumList.length);
        this.applyFilter();
      },
      error: () => {
        this.kurikulumList = [];
        this.filteredList = [];
        this.pagedList = [];
        this.updateStatValue('kurikulum', 0);
      },
    });
  }

  private updateStatValue(key: string, value: number): void {
    this.stats = this.stats.map((item) =>
      item.key === key ? { ...item, value } : item
    );
  }

  private setDummyVisitors(): void {
    const dummyValue = Math.floor(Math.random() * 150) + 50; // nilai acak agar tidak 0
    this.updateStatValue('visitors', dummyValue);
  }

  applyFilter(): void {
    const term = this.searchTerm.toLowerCase();
    const selected = this.selectedProdiId;
    this.filteredList = this.kurikulumList.filter((k) => {
      const matchSearch =
        !term ||
        k.idKurikulum?.toLowerCase().includes(term) ||
        k.namaKurikulum?.toLowerCase().includes(term);
      const matchProdi =
        !selected || Number(k.idProdi) === selected;
      const status = k.status || 'Aktif';
      const matchStatus =
        this.selectedStatus === 'all' ||
        this.selectedStatus === status;
      return matchSearch && matchProdi && matchStatus;
    });
    this.page = 1;
    this.updatePagination();
  }

  setStatusFilter(status: 'all' | StatusKurikulum): void {
    this.selectedStatus = status;
    this.applyFilter();
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.page = page;
    this.updatePagination();
  }

  private updatePagination(): void {
    this.totalPages = Math.max(
      1,
      Math.ceil(this.filteredList.length / this.pageSize)
    );
    const start = (this.page - 1) * this.pageSize;
    this.pagedList = this.filteredList.slice(start, start + this.pageSize);
  }

  openCreateModal(): void {
    this.modalOpen = true;
    this.editing = false;
    this.errorMsg = '';
    this.form.reset({
      idKurikulum: 'Otomatis',
      namaKurikulum: '',
      idProdi: null,
      file: '',
      status: 'Aktif',
    });
  }

  openEditModal(row: KurikulumRow): void {
    this.modalOpen = true;
    this.editing = true;
    this.errorMsg = '';
    this.form.reset({
      idKurikulum: row.idKurikulum,
      namaKurikulum: row.namaKurikulum,
      idProdi: row.idProdi,
      file: row.file || '',
      status: row.status || 'Aktif',
    });
  }

  closeModal(): void {
    this.modalOpen = false;
    this.errorMsg = '';
    this.selectedFile = null;
    if (this.previewObjectUrl) {
      URL.revokeObjectURL(this.previewObjectUrl);
      this.previewObjectUrl = null;
    }
  }

  saveKurikulum(): void {
    this.errorMsg = '';
    if (this.form.invalid) {
      this.errorMsg = 'Lengkapi data wajib.';
      return;
    }
    const formValue = this.form.getRawValue();
    const { idKurikulum, ...rest } = formValue;
    const basePayload: KurikulumRow = {
      ...(rest as KurikulumRow),
      createdBy: 1,
    };

    if (!this.editing) {
      this.preparePayloadWithFile(basePayload).subscribe((data: KurikulumRow | null) => {
        if (!data) return;
        this.kurikulumService.createKurikulum(data).subscribe({
          next: () => {
            this.closeModal();
            this.loadKurikulum();
          },
          error: (err) => {
            this.errorMsg = err?.message || 'Gagal menambah kurikulum';
          },
        });
      });
    } else {
      const updatePayload: KurikulumRow = {
        ...basePayload,
        idKurikulum: idKurikulum,
      };
      this.preparePayloadWithFile(updatePayload).subscribe((data: KurikulumRow | null) => {
        if (!data || !data.idKurikulum) {
          this.errorMsg = 'ID kurikulum tidak ditemukan';
          return;
        }
        this.kurikulumService
          .updateKurikulum(data.idKurikulum, data)
          .subscribe({
            next: () => {
              this.closeModal();
              this.loadKurikulum();
            },
            error: (err) => {
              this.errorMsg = err?.message || 'Gagal mengubah kurikulum';
            },
          });
      });
    }
  }

  toggleStatus(row: KurikulumRow): void {
    if (!row.idKurikulum) {
      this.errorMsg = 'ID kurikulum tidak ditemukan';
      return;
    }
    const nextStatus: StatusKurikulum =
      row.status === 'Aktif' ? 'Tidak aktif' : 'Aktif';
    const payload = { ...row, status: nextStatus };
    this.kurikulumService.updateKurikulum(row.idKurikulum, payload).subscribe({
      next: () => {
        row.status = nextStatus;
        this.applyFilter();
      },
      error: () => {
        // jika gagal, tidak ubah state
      },
    });
  }

  confirmDelete(row: KurikulumRow): void {
    if (!row.idKurikulum) {
      this.errorMsg = 'ID kurikulum tidak ditemukan';
      return;
    }
    const yakin = confirm(`Hapus kurikulum ${row.idKurikulum}?`);
    if (!yakin) return;
    this.kurikulumService.deleteKurikulum(row.idKurikulum).subscribe({
      next: () => this.loadKurikulum(),
      error: () => {},
    });
  }

  getProdiName(id: number | null | undefined): string {
    const p = this.prodiList.find((x) => x.idProdi === id);
    return p ? p.namaProdi : '';
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, idx) => idx + 1);
  }

  openFile(url: string | undefined | null, event?: Event): void {
    event?.preventDefault();
    if (!url) return;
    this.kurikulumService.downloadFile(url).subscribe({
      next: (blob) => {
        if (this.previewObjectUrl) {
          URL.revokeObjectURL(this.previewObjectUrl);
        }
        const pdfBlob =
          blob.type === 'application/pdf'
            ? blob
            : new Blob([blob], { type: 'application/pdf' });
        this.previewObjectUrl = URL.createObjectURL(pdfBlob);
        window.open(this.previewObjectUrl, '_blank', 'noopener');
      },
      error: () => {
        this.errorMsg = 'Gagal membuka file';
      },
    });
  }

  handleFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      this.form.patchValue({ file: '' });
      this.selectedFile = null;
      return;
    }
    this.selectedFile = file;
    this.form.patchValue({ file: file.name });
  }

  onProdiFilterChange(value: any): void {
    this.selectedProdiId =
      value === null || value === '' ? null : Number(value);
    this.applyFilter();
  }

  private preparePayloadWithFile(payload: KurikulumRow): Observable<KurikulumRow | null> {
    // Kembalikan payload apa adanya jika tidak ada file baru
    if (!this.selectedFile) {
      return of(payload as KurikulumRow);
    }
    return this.kurikulumService.uploadFile(this.selectedFile).pipe(
      map((res) => ({ ...payload, file: res.filename }) as KurikulumRow),
      catchError((err) => {
        this.errorMsg = err?.message || 'Gagal mengunggah file';
        return of(null);
      })
    ) as Observable<KurikulumRow | null>;
  }
}
