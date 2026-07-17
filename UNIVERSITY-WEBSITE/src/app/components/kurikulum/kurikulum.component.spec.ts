import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { KurikulumComponent } from './kurikulum.component';
import { KurikulumService } from '../../services/kurikulum.service';
import { Prodi } from '../../models/prodi.model';
import { Kurikulum } from '../../models/kurikulum.model';

describe('KurikulumComponent', () => {
  let component: KurikulumComponent;
  let fixture: ComponentFixture<KurikulumComponent>;
  let routerSpy: jasmine.SpyObj<Router>;

  const prodiMock: Prodi[] = [
    { idProdi: 1, namaProdi: 'D3 Teknologi Informasi' },
    { idProdi: 2, namaProdi: 'D3 Teknik Sipil' },
    { idProdi: 3, namaProdi: 'D4 Teknologi Rekayasa Otomotif' },
    { idProdi: 4, namaProdi: 'D3 Akuntansi' },
  ];
  const kurikulumMock: Kurikulum[] = [
    { idKurikulum: 'KM01', namaKurikulum: '2024', idProdi: 1, status: 'Aktif' },
  ];

  const serviceStub = {
    getProdi: () => of(prodiMock),
    getKurikulum: () => of(kurikulumMock),
  };

  beforeEach(async () => {
    (window as any).IntersectionObserver = class {
      constructor(public cb: any) {}
      observe() {}
      unobserve() {}
      disconnect() {}
    };

    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [KurikulumComponent],
      providers: [
        { provide: KurikulumService, useValue: serviceStub },
        { provide: Router, useValue: routerSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(KurikulumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render slider with 3 slides', () => {
    const slides = fixture.nativeElement.querySelectorAll('.slide');
    expect(slides.length).toBe(3);
  });

  it('should auto-advance slide', fakeAsync(() => {
    const initial = component.activeSlide;
    tick(5000);
    expect(component.activeSlide).not.toBe(initial);
  }));

  it('should render Tentang Kurikulum section', () => {
    const about = fixture.nativeElement.querySelector('.about-box');
    expect(about).toBeTruthy();
  });

  it('should navigate to detail when clicking Selengkapnya', () => {
    fixture.detectChanges();
    const actionBtn: HTMLButtonElement | null =
      fixture.nativeElement.querySelector('.prodi-btn-mini');
    expect(actionBtn).toBeTruthy();
    actionBtn!.click();
    expect(routerSpy.navigate).toHaveBeenCalled();
  });

  it('should render 4 prodi cards', () => {
    const cards = fixture.nativeElement.querySelectorAll('.prodi-card');
    expect(cards.length).toBe(4);
  });
});
