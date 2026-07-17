import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DosenTsComponent } from './dsnts.component';

describe('Dosenp', () => {
  let component: DosenTsComponent;
  let fixture: ComponentFixture<DosenTsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DosenTsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DosenTsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
