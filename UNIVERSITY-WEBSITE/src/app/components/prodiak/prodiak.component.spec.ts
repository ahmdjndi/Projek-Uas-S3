import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdiAkComponent } from './prodiak.component';

describe('ProdiTi', () => {
  let component: ProdiAkComponent;
  let fixture: ComponentFixture<ProdiAkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdiAkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdiAkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
