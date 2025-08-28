import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeSharedComponent } from './employee-shared.component';

describe('EmployeeSharedComponent', () => {
  let component: EmployeeSharedComponent;
  let fixture: ComponentFixture<EmployeeSharedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeSharedComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EmployeeSharedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
