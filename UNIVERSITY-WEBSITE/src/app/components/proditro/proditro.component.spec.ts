import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdiTroComponent } from './proditro.component';

describe('ProdiTro', () => {
  let component: ProdiTroComponent;
  let fixture: ComponentFixture<ProdiTroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdiTroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdiTroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
