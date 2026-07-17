import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DosenTroComponent } from './dsntro.component';

describe('Dosenp', () => {
  let component: DosenTroComponent;
  let fixture: ComponentFixture<DosenTroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DosenTroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DosenTroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
