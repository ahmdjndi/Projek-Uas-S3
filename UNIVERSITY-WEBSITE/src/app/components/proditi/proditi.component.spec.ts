import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdiTiComponent } from './proditi.component';

describe('ProdiTi', () => {
  let component: ProdiTiComponent;
  let fixture: ComponentFixture<ProdiTiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdiTiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdiTiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
