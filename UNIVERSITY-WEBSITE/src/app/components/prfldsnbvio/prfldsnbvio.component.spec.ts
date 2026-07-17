import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrfldsnbvioComponent } from './prfldsnbvio.component';

describe('Prfldsnbvio', () => {
  let component: PrfldsnbvioComponent;
  let fixture: ComponentFixture<PrfldsnbvioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrfldsnbvioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrfldsnbvioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
