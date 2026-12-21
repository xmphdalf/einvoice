# einvoice

Turn an invoice that exists only as a PDF or an image into a structured e-invoice in XML, with a
validation report and a review screen for fixing and confirming every extracted value.

> **Status:** early scaffold. The design is in [RFC 0001](docs/rfc/0001-einvoice-design.md); the
> code so far is interfaces and stubs. `einvoice` is a working name.

## What it does

1. You upload a PDF, PNG or JPEG invoice or credit note.
2. A model reads it into a fixed JSON model of the invoice, with a confidence and a source
   location for every value.
3. You review the values beside the document, fix what is wrong, and confirm identifiers and bank
   details.
4. A format plug-in maps the JSON to XML, which is checked against the official rules for that
   format and against our own checks.

Formats are plug-ins. The first two are **Peppol BIS Billing 3.0** and **PINT-AE**.

## What it does not do

- It does not send e-invoices on any network. It is not a Peppol Access Point or any national
  service provider.
- It does not report anything to any tax authority, and it gives no tax advice.
- It is not certified and is not compliance software. A passing report says which rules and which
  artefact version were checked, nothing more.
- It is not an archive. Keeping legal records stays with your own systems.

## Repository layout

```text
apps/
  web/                 Next.js app: upload, review, report, downloads
  api/                 Fastify server: uploads, versions, profiles, mapping, export gate
  worker/              queue consumer: file checks, rendering, extraction
packages/
  canonical/           canonical invoice types, JSON Schema, decimal helpers, migrations
  extraction/          provider interface, prompts, chunking, visibility check, confidence
  plugin-api/          FormatPlugin interface and shared types
  ubl-writer/          shared UBL serialisation
  plugin-peppol-bis/   Peppol BIS Billing 3.0 plug-in
  plugin-pint-ae/      PINT-AE plug-in
  validator-client/    validator sidecar client and report parsing
  samples/             sample generator, ground truth, eval runner
services/
  validator/           validator sidecar image and pinned artefacts
docs/
  rfc/                 design RFCs
  adr/                 architecture decision records
```

## Getting started

Requirements: Node.js 22.18 or later (see `.nvmrc`) and pnpm, enabled through Corepack.

```sh
corepack enable
pnpm install
pnpm check
```

`pnpm install` also sets up the git hooks that check commit messages and format staged files.

| Command                | What it does                                      |
| ---------------------- | ------------------------------------------------- |
| `pnpm lint`            | ESLint with type-aware rules                      |
| `pnpm format`          | Prettier, writing changes                         |
| `pnpm typecheck`       | TypeScript in strict mode, every workspace        |
| `pnpm test`            | Vitest across all apps and packages               |
| `pnpm build`           | Build every workspace in dependency order         |
| `pnpm check`           | Formatting, lint, typecheck and tests, as CI runs |
| `pnpm --filter <name>` | Run a command in one workspace, for example `dev` |

Run one package's tests with `pnpm vitest run --project @einvoice/canonical`.

The api and worker run straight from TypeScript in development, using Node's built-in type
stripping and the `source` export condition: `pnpm --filter @einvoice/api dev`.

## Documentation

- [RFC 0001: design](docs/rfc/0001-einvoice-design.md)
- [Architecture decision records](docs/adr/README.md)
- [Contributing](CONTRIBUTING.md)

## Renaming the project

The working name appears as the root package name `einvoice` and the workspace scope
`@einvoice/`. To rename, replace both across the repository and run `pnpm install` to refresh the
lockfile.

## License

[MIT](LICENSE) © Mihir Lathiya
