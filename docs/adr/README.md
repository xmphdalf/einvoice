# Architecture decision records

Each file records one architecture decision in the format described by Michael Nygard: context, decision and consequences. The design behind them is [RFC 0001](../rfc/0001-einvoice-design.md), section 14.

| ADR                                                            | Title                                          | Status   |
| -------------------------------------------------------------- | ---------------------------------------------- | -------- |
| [0001](0001-canonical-model-between-extraction-and-formats.md) | Canonical model between extraction and formats | Proposed |
| [0002](0002-kosit-validator-as-long-lived-sidecar.md)          | KoSIT validator as a long-lived sidecar        | Proposed |
| [0003](0003-pg-boss-on-postgres-as-the-queue.md)               | pg-boss on Postgres as the queue               | Proposed |
| [0004](0004-bedrock-model-behind-a-provider-interface.md)      | Claude on Bedrock behind a provider interface  | Proposed |
| [0005](0005-no-transmission.md)                                | No transmission                                | Proposed |
| [0006](0006-confirmation-before-export.md)                     | Confirmation before export                     | Proposed |
| [0007](0007-fastify-for-the-api.md)                            | Fastify for the API                            | Proposed |

## Writing a new ADR

1. Copy [template.md](template.md) to the next free number, for example `0008-short-title.md`.
2. Fill in context, decision and consequences, and set the status to Proposed.
3. Add a row to the table above and open a pull request with a `docs(adr):` commit.

An accepted ADR is not edited to change its decision. Write a new ADR that supersedes it, and set the old one's status to "Superseded by NNNN".
