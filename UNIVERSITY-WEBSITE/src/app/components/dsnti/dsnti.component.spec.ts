import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DosenTiComponent } from './dsnti.component';

describe('Dosenp', () => {
  let component: DosenTiComponent;
  let fixture: ComponentFixture<DosenTiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DosenTiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DosenTiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
