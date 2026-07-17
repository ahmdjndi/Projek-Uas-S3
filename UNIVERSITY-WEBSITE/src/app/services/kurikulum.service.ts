import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../environment/environment';
import { Kurikulum } from '../models/kurikulum.model';
import { Prodi } from '../models/prodi.model';

@Injectable({ providedIn: 'root' })
export class KurikulumService {
  private kurikulumUrl = `${environment.apiUrl}/kurikulum`;
  private prodiUrl = `${environment.apiUrl}/prodi`;
  private fileUrl = `${environment.apiUrl}/files`;

  constructor(private http: HttpClient) {}

  private jsonHeaders() {
    return { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
  }

  // Prodi
  getProdi(): Observable<Prodi[]> {
    return this.http
      .get<Prodi[]>(this.prodiUrl)
      .pipe(catchError(() => of([] as Prodi[])));
  }
  createProdi(p: Prodi): Observable<Prodi> {
    return this.http.post<Prodi>(this.prodiUrl, p, this.jsonHeaders());
  }
  updateProdi(id: number, p: Prodi): Observable<Prodi> {
    return this.http.put<Prodi>(
      `${this.prodiUrl}/${id}`,
      p,
      this.jsonHeaders()
    );
  }
  deleteProdi(id: number): Observable<void> {
    return this.http.delete<void>(`${this.prodiUrl}/${id}`);
  }

  // Kurikulum
  getKurikulum(): Observable<Kurikulum[]> {
    return this.http
      .get<Kurikulum[]>(this.kurikulumUrl)
      .pipe(catchError(() => of([] as Kurikulum[])));
  }
  getKurikulumById(id: string): Observable<Kurikulum | null> {
    return this.http
      .get<Kurikulum>(`${this.kurikulumUrl}/${id}`)
      .pipe(catchError(() => of(null)));
  }
  createKurikulum(payload: Kurikulum): Observable<Kurikulum> {
    return this.http.post<Kurikulum>(
      this.kurikulumUrl,
      payload,
      this.jsonHeaders()
    );
  }
  updateKurikulum(id: string, payload: Kurikulum): Observable<Kurikulum> {
    return this.http.put<Kurikulum>(
      `${this.kurikulumUrl}/${id}`,
      payload,
      this.jsonHeaders()
    );
  }
  updateKurikulumStatus(
    id: string,
    status: 'Aktif' | 'Tidak aktif'
  ): Observable<Kurikulum> {
    return this.http.patch<Kurikulum>(
      `${this.kurikulumUrl}/${id}/status`,
      { status },
      this.jsonHeaders()
    );
  }
  deleteKurikulum(id: string): Observable<void> {
    return this.http.delete<void>(`${this.kurikulumUrl}/${id}`);
  }

  // File
  uploadFile(file: File): Observable<{ filename: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ filename: string }>(
      `${this.fileUrl}/upload`,
      formData
    );
  }
  downloadFile(filename: string): Observable<Blob> {
    return this.http.get(`${this.fileUrl}/${filename}`, {
      responseType: 'blob',
    });
  }

  getApiStatus(): Observable<boolean> {
    return this.http.get(this.kurikulumUrl, this.jsonHeaders()).pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }
}
