import { Component, OnInit } from '@angular/core';
import { validaCNPJ } from 'ngx-cnpj-cpf-validator';

@Component({
    selector: 'app-valida-cnpj',
    templateUrl: './valida-cnpj.component.html',
    styleUrls: ['./valida-cnpj.component.css'],
    standalone: false
})
export class ValidaCnpjComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  public onValidateCNPJ(value: string) {
    if (validaCNPJ(value)) {
      alert('CNPJ válido');
    } else {
      alert('CNPJ inválido');
    }
  }
}
