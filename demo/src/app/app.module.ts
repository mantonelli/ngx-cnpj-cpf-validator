import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { PoModule } from '@po-ui/ng-components';
import { PoTemplatesModule } from '@po-ui/ng-templates';

import { AppComponent } from './app.component';
import { ValidaCpfComponent } from './valida-cpf/valida-cpf.component';
import { ValidaCnpjComponent } from './valida-cnpj/valida-cnpj.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

@NgModule({ declarations: [AppComponent, ValidaCpfComponent, ValidaCnpjComponent],
    bootstrap: [AppComponent], imports: [BrowserModule, PoModule, ReactiveFormsModule, PoTemplatesModule], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class AppModule {}
