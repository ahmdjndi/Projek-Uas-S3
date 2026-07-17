import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrfldsnpgunComponent } from './prfldsnpgun.component';

describe('Prfldsnpgun', () => {
  let component: PrfldsnpgunComponent;
  let fixture: ComponentFixture<PrfldsnpgunComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrfldsnpgunComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrfldsnpgunComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
