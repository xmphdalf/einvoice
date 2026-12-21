# Contributing

Thanks for taking the time to contribute. This guide covers setup, commits, and how design
decisions are recorded.

## Setup

```sh
corepack enable
pnpm install
pnpm check
```

`pnpm check` runs the same formatting, lint, typecheck and test steps as CI. Run it before you
open a pull request.

## Branches and pull requests

- Branch from `main` and keep each pull request to one change.
- Pull requests are squash-merged, so the pull request title must also be a conventional commit.
- CI must pass: formatting, lint, typecheck, tests, build and the secret scan.
- Add or update tests with every behaviour change. Mappers need golden files.
- Only made-up sample invoices belong in the repository or in tests. Never commit a real invoice,
  a real identifier or a secret.

## Commit messages

Commits follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). The
`commit-msg` hook and CI check every message with commitlint.

```text
<type>(<optional scope>): <description>

<optional body>

<optional footer>
```

Types:

| Type       | Use for                                                   |
| ---------- | --------------------------------------------------------- |
| `feat`     | A new feature                                             |
| `fix`      | A bug fix                                                 |
| `docs`     | Documentation only, including RFCs and ADRs               |
| `refactor` | A code change that neither fixes a bug nor adds a feature |
| `perf`     | A performance improvement                                 |
| `test`     | Adding or fixing tests                                    |
| `build`    | Build system or dependencies                              |
| `ci`       | CI configuration                                          |
| `chore`    | Maintenance that does not touch source or tests           |
| `revert`   | Reverting an earlier commit                               |
| `style`    | Formatting only                                           |

Use the workspace name without the `@einvoice/` prefix as the scope, for example `api`,
`canonical` or `plugin-peppol-bis`, or `adr` and `rfc` for design documents.

Examples:

```text
feat(plugin-peppol-bis): map seller endpoint ID from the profile
fix(canonical): keep printed precision on line amounts
docs(adr): add 0008 for object storage provider
```

Mark a breaking change with `!` after the type or scope, and explain it in a `BREAKING CHANGE:`
footer.

Keep the subject line in the imperative mood, lower case, and without a trailing full stop. Wrap the
body at 100 characters.

## Design changes

- A new design or a large change starts as an RFC in [`docs/rfc/`](docs/rfc/README.md).
- Each architecture decision gets an ADR in [`docs/adr/`](docs/adr/README.md), copied from the
  template. Accepted ADRs are superseded by new ones, not edited.
- A change that contradicts an accepted ADR needs a new ADR in the same pull request.

## Adding a format plug-in

A new format is one package under `packages/plugin-<id>/` implementing `FormatPlugin` from
`@einvoice/plugin-api`, one pinned artefact set under `services/validator/artefacts/`, and one
set of samples with golden XML. See [RFC 0001, section 7.5](docs/rfc/0001-einvoice-design.md#75-adding-a-third-plug-in).
