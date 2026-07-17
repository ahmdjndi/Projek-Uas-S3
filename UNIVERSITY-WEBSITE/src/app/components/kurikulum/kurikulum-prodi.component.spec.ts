import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { KurikulumProdiComponent } from './kurikulum-prodi.component';
import { KurikulumService } from '../../services/kurikulum.service';
import { Kurikulum } from '../../models/kurikulum.model';
import { Prodi } from '../../models/prodi.model';

describe('KurikulumProdiComponent', () => {
  let component: KurikulumProdiComponent;
  let fixture: ComponentFixture<KurikulumProdiComponent>;

  const kurikulumMock: Kurikulum[] = [
    { idKurikulum: 'KM01', namaKurikulum: 'K1', idProdi: 1, status: 'Aktif' },
    { idKurikulum: 'KM02', namaKurikulum: 'K2', idProdi: 1, status: 'Tidak aktif' },
    { idKurikulum: 'KM03', namaKurikulum: 'K3', idProdi: 1, status: 'Aktif' },
    { idKurikulum: 'KM04', namaKurikulum: 'Data', idProdi: 1, status: 'Aktif' },
  ];

  const prodiMock: Prodi[] = [{ idProdi: 1, namaProdi: 'Prodi A' }];

  const serviceStub = {
    getProdi: () => of(prodiMock),
    getKurikulum: () => of(kurikulumMock),
    downloadFile: () => of(new Blob()),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KurikulumProdiComponent],
      providers: [
        { provide: KurikulumService, useValue: serviceStub },
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(new Map([['idProdi', '1']])) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(KurikulumProdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should order Aktif first when filter all', fakeAsync(() => {
    component.applyFilter();
    tick();
    expect(component.filtered[0].status).toBe('Aktif');
  }));

  it('should filter by search term', () => {
    component.searchTerm = 'Data';
    component.applyFilter();
    expect(component.filtered.length).toBe(1);
  });

  it('should paginate', () => {
    component.pageSize = 2;
    component.applyFilter();
    expect(component.totalPages).toBeGreaterThan(1);
    component.setPage(2);
    expect(component.page).toBe(2);
  });
});
