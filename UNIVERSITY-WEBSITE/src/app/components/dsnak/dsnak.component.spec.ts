import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DosenAkComponent } from './dsnak.component';

describe('Dosenp', () => {
  let component: DosenAkComponent;
  let fixture: ComponentFixture<DosenAkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DosenAkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DosenAkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
