# 0003. pg-boss on Postgres as the queue

- Status: Proposed
- Date: 2026-12-20
- Deciders: Mihir Lathiya
- Related: [RFC 0001, section 5.3](../rfc/0001-einvoice-design.md#53-sync-and-async-boundaries), [section 8.5](../rfc/0001-einvoice-design.md#85-jobs-retries-and-timeouts)

## Context

Extraction takes tens of seconds, depends on a provider that throttles and fails, and costs money, so it runs asynchronously. The queue needs retries and visibility for a few hundred jobs a month. The api inserts a document and its job on upload and should do both atomically.

## Decision

Use pg-boss on the existing Postgres database. The api inserts jobs into pg-boss tables in the same transaction as the document row, and the worker fetches them from Postgres. The api never talks to the worker directly. Queue access sits behind a small interface.

## Consequences

- One less service to run and pay for, and the document and its job are written in one transaction.
- pg-boss is not built for high throughput. That fits the expected volume, and the small interface keeps a later move to another queue contained.
- The worker throws only for retryable errors; terminal errors complete the job with a failure result so pg-boss does not retry them.
