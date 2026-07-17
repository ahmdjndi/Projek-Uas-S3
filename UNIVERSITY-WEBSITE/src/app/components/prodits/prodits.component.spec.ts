import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdiTsComponent } from './prodits.component';

describe('ProdiTi', () => {
  let component: ProdiTsComponent;
  let fixture: ComponentFixture<ProdiTsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdiTsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdiTsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
