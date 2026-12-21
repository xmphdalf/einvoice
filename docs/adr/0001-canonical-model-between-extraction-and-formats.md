# 0001. Canonical model between extraction and formats

- Status: Proposed
- Date: 2026-12-20
- Deciders: Mihir Lathiya
- Related: [RFC 0001, section 6](../rfc/0001-einvoice-design.md#6-canonical-invoice-model), [section 7](../rfc/0001-einvoice-design.md#7-format-plug-ins)

## Context

The tool must produce several XML formats (Peppol BIS Billing 3.0 first, then PINT-AE, with an EN 16931 format for Germany as the likely third) from one reading of an uploaded invoice. Users need a review screen that speaks in fields such as "Seller VAT number", not XPaths. Mappers and the extractor should be testable without each other and without calling a model.

Asking the model to write XML directly was considered and rejected:

1. Mapping rules such as "document-level amounts have 2 decimals" or "dates are YYYY-MM-DD without timezone" are deterministic. Code gets them right every time; a model gets them right most of the time, and schematron fails on the exceptions.
2. Direct XML would need a prompt, an eval and a set of failure modes per format, instead of one extraction serving every format.
3. Users would have to correct XML paths rather than named fields.

## Decision

The model fills a JSON invoice model based on EN 16931 semantics, versioned as a JSON Schema in `packages/canonical`. Format plug-ins map from that model to XML. The model never writes XML.

- Amounts are decimal strings, never JSON numbers, and all arithmetic uses a decimal library.
- Provenance, confidence and review status live in a separate map keyed by JSON Pointer, so mappers never see them.
- Fields with no EN 16931 term go into `extensions.<key>`, with one versioned schema per plug-in.
- Every field is optional at schema level; each plug-in's `requiredFields()` decides what its format needs.
- Normalisation (dates, decimals, country names) happens in code, which records each change.

## Consequences

- One extraction, one prompt and one eval serve every format; adding a format does not change extraction.
- Mappers are tested with hand-written JSON and golden XML, and the extractor against ground-truth JSON.
- There is one more schema to version and migrate, plus a versioned extension schema per plug-in. Migrations are pure functions applied on read.
