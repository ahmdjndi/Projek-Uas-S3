import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DosenpComponent } from './dsnp.component';

describe('Dosenp', () => {
  let component: DosenpComponent;
  let fixture: ComponentFixture<DosenpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DosenpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DosenpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
