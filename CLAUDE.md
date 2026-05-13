# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands run from the repo root using yarn (or npm).

```bash
# Install dependencies
yarn install

# Build the library (outputs to dist/cnpj-cpf-validator)
ng build cnpj-cpf-validator
# or production build:
ng build cnpj-cpf-validator --configuration production

# Run library tests (Karma/Jasmine, headless Chrome)
ng test cnpj-cpf-validator

# Lint the library
ng lint cnpj-cpf-validator

# Run the standalone demo app (separate workspace in demo/)
cd demo && yarn install && ng serve
```

## Architecture

This is an Angular workspace (Angular 11) configured via `ng-packagr`. There are two distinct pieces:

**Library** (`projects/cnpj-cpf-validator/`) — the publishable package (`ngx-cnpj-cpf-validator` on npm). Despite living in a file named `cnpj-cpf-validator.component.ts`, the library has **no Angular components or directives** — it exports only:
- `validaCPF(value: string): boolean` — standalone CPF validation function
- `validaCNPJ(value: string): boolean` — standalone CNPJ validation function
- `CnpjCpfValidator(tipoPessoa: TipoPessoa): AsyncValidatorFn` — Angular reactive forms async validator factory
- `TipoPessoa` enum (`PESSOA_FISICA = 1`, `PESSOA_JURIDICA = 2`)
- `CnpjCpfValidatorModule` — empty NgModule, kept for conventional library packaging

The validation error key emitted is `cnpjCpfInvalid: true`. Both `validaCPF` and `validaCNPJ` strip non-digit characters before validating, so masked inputs (e.g. `999.999.999-99`) work without pre-processing.

**Demo app** (`demo/`) — a completely separate Angular workspace with its own `package.json`, `angular.json`, and `yarn.lock`. It demonstrates the library usage with PO-UI components. It links to the library via a local path or npm, not via the workspace `dist/`.

The `angular.json` at the root also references a `projects/demo` path that does not exist — only `projects/cnpj-cpf-validator` is present. The real demo lives at `demo/`.

## Publishing

Build the production bundle, then publish from the dist folder:

```bash
ng build cnpj-cpf-validator --configuration production
cd dist/cnpj-cpf-validator
npm publish
```
