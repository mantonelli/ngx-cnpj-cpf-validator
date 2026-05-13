import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidaCpfComponent } from './valida-cpf.component';

describe('ValidaCpfComponent', () => {
  let component: ValidaCpfComponent;
  let fixture: ComponentFixture<ValidaCpfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidaCpfComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ValidaCpfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
