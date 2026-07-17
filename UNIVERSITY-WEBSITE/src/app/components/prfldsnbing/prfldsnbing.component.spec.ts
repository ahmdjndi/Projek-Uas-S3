import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrfldsnbingComponent } from './prfldsnbing.component';

describe('Prfldsnbing', () => {
  let component: PrfldsnbingComponent;
  let fixture: ComponentFixture<PrfldsnbingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrfldsnbingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrfldsnbingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
