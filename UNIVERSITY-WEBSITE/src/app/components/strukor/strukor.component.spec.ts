import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrukorComponent } from './strukor.component';

describe('StrukorComponent', () => {
  let component: StrukorComponent;
  let fixture: ComponentFixture<StrukorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrukorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StrukorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
