import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { CnpjCpfValidator, TipoPessoa } from 'ngx-cnpj-cpf-validator';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent implements OnInit {
  public form: UntypedFormGroup;

  public ngOnInit(): void {
    this.form = new UntypedFormGroup({
      cnpj: new UntypedFormControl(
        '',
        [],
        [CnpjCpfValidator(TipoPessoa.PESSOA_JURIDICA)]
      ),
      cpf: new UntypedFormControl(
        '',
        [],
        [CnpjCpfValidator(TipoPessoa.PESSOA_FISICA)]
      ),
    });
  }

  get f(): UntypedFormGroup {
    return this.form;
  }
}
