import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaprasComponent } from './sapras.component';

describe('SaprasComponent', () => {
  let component: SaprasComponent;
  let fixture: ComponentFixture<SaprasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaprasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaprasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
