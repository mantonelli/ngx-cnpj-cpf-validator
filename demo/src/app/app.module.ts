import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { PoModule } from '@po-ui/ng-components';
import { PoTemplatesModule } from '@po-ui/ng-templates';

import { AppComponent } from './app.component';
import { ValidaCpfComponent } from './valida-cpf/valida-cpf.component';
import { ValidaCnpjComponent } from './valida-cnpj/valida-cnpj.component';

@NgModule({
  declarations: [AppComponent, ValidaCpfComponent, ValidaCnpjComponent],
  imports: [BrowserModule, PoModule, ReactiveFormsModule, PoTemplatesModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
