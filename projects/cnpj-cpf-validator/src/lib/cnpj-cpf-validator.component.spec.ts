import { UntypedFormControl } from '@angular/forms';
import {
  CnpjCpfValidator,
  TipoPessoa,
  validaCNPJ,
  validaCPF,
} from './cnpj-cpf-validator.component';

describe('validaCPF', () => {
  it('válido com máscara', () => expect(validaCPF('529.982.247-25')).toBeTrue());
  it('válido sem máscara', () => expect(validaCPF('52998224725')).toBeTrue());
  it('inválido — todos iguais', () => expect(validaCPF('111.111.111-11')).toBeFalse());
  it('inválido — dígito errado', () => expect(validaCPF('529.982.247-26')).toBeFalse());
  it('inválido — tamanho errado', () => expect(validaCPF('1234')).toBeFalse());
  it('null → false', () => expect(validaCPF(null)).toBeFalse());
});

describe('validaCNPJ', () => {
  it('válido com máscara', () => expect(validaCNPJ('11.222.333/0001-81')).toBeTrue());
  it('válido sem máscara', () => expect(validaCNPJ('11222333000181')).toBeTrue());
  it('inválido — todos iguais', () => expect(validaCNPJ('11.111.111/1111-11')).toBeFalse());
  it('inválido — dígito errado', () => expect(validaCNPJ('11.222.333/0001-82')).toBeFalse());
  it('inválido — tamanho errado', () => expect(validaCNPJ('1234')).toBeFalse());
  it('null → false', () => expect(validaCNPJ(null)).toBeFalse());
});

describe('CnpjCpfValidator', () => {
  it('CPF válido → null', (done) => {
    const ctrl = new UntypedFormControl('529.982.247-25');
    (CnpjCpfValidator(TipoPessoa.PESSOA_FISICA)(ctrl) as any).subscribe((r: any) => {
      expect(r).toBeNull();
      done();
    });
  });

  it('CPF inválido → cnpjCpfInvalid', (done) => {
    const ctrl = new UntypedFormControl('529.982.247-26');
    (CnpjCpfValidator(TipoPessoa.PESSOA_FISICA)(ctrl) as any).subscribe((r: any) => {
      expect(r).toEqual({ cnpjCpfInvalid: true });
      done();
    });
  });

  it('CNPJ válido → null', (done) => {
    const ctrl = new UntypedFormControl('11.222.333/0001-81');
    (CnpjCpfValidator(TipoPessoa.PESSOA_JURIDICA)(ctrl) as any).subscribe((r: any) => {
      expect(r).toBeNull();
      done();
    });
  });

  it('CNPJ inválido → cnpjCpfInvalid', (done) => {
    const ctrl = new UntypedFormControl('11.222.333/0001-82');
    (CnpjCpfValidator(TipoPessoa.PESSOA_JURIDICA)(ctrl) as any).subscribe((r: any) => {
      expect(r).toEqual({ cnpjCpfInvalid: true });
      done();
    });
  });

  it('ctrl vazio → null', (done) => {
    const ctrl = new UntypedFormControl('');
    (CnpjCpfValidator(TipoPessoa.PESSOA_FISICA)(ctrl) as any).subscribe((r: any) => {
      expect(r).toBeNull();
      done();
    });
  });

  it('ctrl disabled → null', (done) => {
    const ctrl = new UntypedFormControl({ value: '529.982.247-25', disabled: true });
    (CnpjCpfValidator(TipoPessoa.PESSOA_FISICA)(ctrl) as any).subscribe((r: any) => {
      expect(r).toBeNull();
      done();
    });
  });
});
