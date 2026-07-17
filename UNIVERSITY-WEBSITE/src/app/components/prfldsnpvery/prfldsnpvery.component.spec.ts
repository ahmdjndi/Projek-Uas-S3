import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrfldsnpveryComponent } from './prfldsnpvery.component';

describe('Prfldsnpvery', () => {
  let component: PrfldsnpveryComponent;
  let fixture: ComponentFixture<PrfldsnpveryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrfldsnpveryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrfldsnpveryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
