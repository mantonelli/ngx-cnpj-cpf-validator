import { Component, OnInit } from '@angular/core';
import { validaCPF } from 'ngx-cnpj-cpf-validator';

@Component({
    selector: 'app-valida-cpf',
    templateUrl: './valida-cpf.component.html',
    styleUrls: ['./valida-cpf.component.css'],
    standalone: false
})
export class ValidaCpfComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  public onValidateCPF(value: string) {
    if (validaCPF(value)) {
      alert('CPF válido');
    } else {
      alert('CPF inválido');
    }
  }
}
