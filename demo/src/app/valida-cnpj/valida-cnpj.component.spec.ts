import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidaCnpjComponent } from './valida-cnpj.component';

describe('ValidaCnpjComponent', () => {
  let component: ValidaCnpjComponent;
  let fixture: ComponentFixture<ValidaCnpjComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidaCnpjComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ValidaCnpjComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
