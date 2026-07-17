import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { KurikulumService } from '../../services/kurikulum.service';
import { Kurikulum } from '../../models/kurikulum.model';
import { Prodi } from '../../models/prodi.model';

type StatusFilter = 'all' | 'Aktif' | 'Tidak aktif';

@Component({
  selector: 'app-kurikulum-prodi',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './kurikulum-prodi.component.html',
  styleUrls: ['./kurikulum-prodi.component.css'],
})
export class KurikulumProdiComponent implements OnInit, OnDestroy {
  prodiId: number | null = null;
  prodiList: Prodi[] = [];
  prodiName = '';
  prodiHeadline = '';

  kurikulumList: Kurikulum[] = [];
  filtered: Kurikulum[] = [];
  paged: Kurikulum[] = [];

  searchTerm = '';
  statusFilter: StatusFilter = 'all';
  page = 1;
  pageSize = 10;
  totalPages = 1;
  private previewObjectUrl: string | null = null;

  private sub: any;

  constructor(
    private route: ActivatedRoute,
    private service: KurikulumService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sub = this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('idProdi'));
      this.prodiId = Number.isFinite(id) ? id : null;
      this.page = 1;
      this.loadData();
    });
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
    this.revokePreviewUrl();
  }

  loadData(): void {
    this.revokePreviewUrl();
    this.service.getProdi().subscribe((res) => {
      this.prodiList = res || [];
      const found = this.prodiList.find((p) => p.idProdi === this.prodiId);
      this.prodiName = found ? found.namaProdi : '';
      this.prodiHeadline = found
        ? `KURIKULUM ${found.namaProdi}`.toUpperCase()
        : 'KURIKULUM';
    });

    this.service.getKurikulum().subscribe((res) => {
      this.kurikulumList = res || [];
      this.applyFilter();
    });
  }

  applyFilter(): void {
    const term = this.searchTerm.toLowerCase();
    const filtered = this.kurikulumList.filter((k) => {
      if (this.prodiId && k.idProdi !== this.prodiId) return false;
      const status = (k.status || 'Aktif').trim();
      const matchStatus =
        this.statusFilter === 'all' || status === this.statusFilter;
      const matchSearch =
        !term ||
        k.idKurikulum?.toLowerCase().includes(term) ||
        k.namaKurikulum?.toLowerCase().includes(term);
      return matchStatus && matchSearch;
    });

    // Sort: Aktif dulu jika filter all
    if (this.statusFilter === 'all') {
      filtered.sort((a, b) => {
        const sa = (a.status || 'Aktif').trim();
        const sb = (b.status || 'Aktif').trim();
        if (sa === sb) return (a.namaKurikulum || '').localeCompare(b.namaKurikulum || '');
        return sa === 'Aktif' ? -1 : 1;
      });
    }

    this.filtered = filtered;
    this.page = 1;
    this.updatePagination();
  }

  setStatusFilter(status: StatusFilter): void {
    this.statusFilter = status;
    this.applyFilter();
  }

  updatePagination(): void {
    this.totalPages = Math.max(1, Math.ceil(this.filtered.length / this.pageSize));
    const start = (this.page - 1) * this.pageSize;
    this.paged = this.filtered.slice(start, start + this.pageSize);
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.page = page;
    this.updatePagination();
  }

  previewFile(file?: string | null, event?: Event): void {
    event?.preventDefault();
    if (!file) return;
    this.service.downloadFile(file).subscribe({
      next: (blob) => {
        this.revokePreviewUrl();
        const pdfBlob =
          blob.type === 'application/pdf'
            ? blob
            : new Blob([blob], { type: 'application/pdf' });
        this.previewObjectUrl = URL.createObjectURL(pdfBlob);
        window.open(this.previewObjectUrl, '_blank', 'noopener');
      },
      error: () => {
        window.open(file, '_blank', 'noopener');
      },
    });
  }

  private revokePreviewUrl(): void {
    if (this.previewObjectUrl) {
      URL.revokeObjectURL(this.previewObjectUrl);
      this.previewObjectUrl = null;
    }
  }

  downloadFile(item?: Kurikulum | null, event?: Event): void {
    event?.preventDefault();
    const file = item?.file;
    if (!file) return;
    const downloadName = this.buildDownloadName(item);

    this.service.downloadFile(file).subscribe({
      next: (blob) => {
        const pdfBlob =
          blob.type === 'application/pdf'
            ? blob
            : new Blob([blob], { type: 'application/pdf' });
        const objectUrl = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = downloadName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
      },
      error: () => {
        const fallback = document.createElement('a');
        fallback.href = file;
        fallback.download = downloadName;
        fallback.target = '_blank';
        fallback.click();
      },
    });
  }

  private buildDownloadName(item?: Kurikulum | null): string {
    const rawFile = item?.file || '';
    const originalFromStorage = this.extractOriginalFileName(rawFile);
    const parts: string[] = [];
    const id = item?.idKurikulum?.trim();
    const name = item?.namaKurikulum?.trim();
    if (id) parts.push(id);
    if (name) parts.push(name);
    let base = originalFromStorage || parts.join('_') || 'kurikulum';
    base = base
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_+|_+$/g, '');
    return `${base || 'kurikulum'}.pdf`;
  }

  private extractOriginalFileName(filePath: string): string {
    const clean = filePath.split('?')[0];
    const filename = clean.substring(clean.lastIndexOf('/') + 1);
    const underscoreIndex = filename.indexOf('_');
    if (underscoreIndex >= 0 && underscoreIndex + 1 < filename.length) {
      return filename.substring(underscoreIndex + 1);
    }
    return filename.replace(/\.pdf$/i, '');
  }

  goBack(): void {
    this.router.navigate(['/kurikulum']);
  }
}
