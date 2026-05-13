import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { CnpjCpfValidator, TipoPessoa } from 'ngx-cnpj-cpf-validator';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  public form: FormGroup;

  public ngOnInit(): void {
    this.form = new FormGroup({
      cnpj: new FormControl(
        '',
        [],
        [CnpjCpfValidator(TipoPessoa.PESSOA_JURIDICA)]
      ),
      cpf: new FormControl(
        '',
        [],
        [CnpjCpfValidator(TipoPessoa.PESSOA_FISICA)]
      ),
    });
  }

  get f(): FormGroup {
    return this.form;
  }
}
