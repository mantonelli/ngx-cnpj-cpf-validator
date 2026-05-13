# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands run from the repo root using yarn (or npm).

```bash
# Install dependencies
yarn install

# Build the library (outputs to dist/ngx-cnpj-cpf-validator)
ng build ngx-cnpj-cpf-validator
# or production build:
ng build ngx-cnpj-cpf-validator --configuration production

# Run library tests (Karma/Jasmine, headless Chrome)
ng test ngx-cnpj-cpf-validator

# Run the standalone demo app (separate workspace in demo/)
cd demo && yarn install && ng serve
```

## Architecture

Angular 19 workspace configured via `ng-packagr`. Two distinct pieces:

**Library** (`projects/ngx-cnpj-cpf-validator/`) — publishable package (`ngx-cnpj-cpf-validator` on npm). Despite living in a file named `cnpj-cpf-validator.component.ts`, the library has **no Angular components or directives** — it exports only:
- `validaCPF(value: string): boolean` — standalone CPF validation
- `validaCNPJ(value: string): boolean` — standalone CNPJ validation
- `CnpjCpfValidator(tipoPessoa: TipoPessoa): AsyncValidatorFn` — Angular reactive forms async validator factory
- `TipoPessoa` enum (`PESSOA_FISICA = 1`, `PESSOA_JURIDICA = 2`)

The validation error key emitted is `cnpjCpfInvalid: true`. Both `validaCPF` and `validaCNPJ` strip non-digit characters before validating, so masked inputs (e.g. `999.999.999-99`) work without pre-processing.

**Demo app** (`demo/`) — separate Angular workspace with its own `package.json`, `angular.json`, and `yarn.lock`. Resolves `ngx-cnpj-cpf-validator` via `tsconfig paths` pointing directly to `../projects/ngx-cnpj-cpf-validator/src/public-api` — no npm download or dist build needed.

## Publishing

```bash
ng build ngx-cnpj-cpf-validator --configuration production
cd dist/ngx-cnpj-cpf-validator
npm publish
```

Bump version in `projects/ngx-cnpj-cpf-validator/package.json` before building.
