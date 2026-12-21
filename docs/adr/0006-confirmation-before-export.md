# 0006. Confirmation before export

- Status: Proposed
- Date: 2026-12-20
- Deciders: Mihir Lathiya
- Related: [RFC 0001, section 8.3](../rfc/0001-einvoice-design.md#83-confidence), [section 8.4](../rfc/0001-einvoice-design.md#84-hidden-text-and-prompt-injection), [section 6.5](../rfc/0001-einvoice-design.md#65-saved-party-profiles)

## Context

Extraction will sometimes be wrong. Uploaded invoices are untrusted, and hidden text (white-on-white or tiny type) can plant values, such as a fake IBAN, that look verbatim. A wrong identifier or bank detail in an exported file is the failure that would hurt users most.

## Decision

Export is blocked while any blocking finding exists or any identifier or bank detail (VAT ID, TRN, legal registration number, endpoint ID, IBAN) is unconfirmed, whatever its confidence band. Text-layer spans must pass the visibility check before they reach the model. There is no override in the UI or the API.

## Consequences

- There is no fully automatic conversion.
- Saved party profiles keep repeat confirmations to one click each, and a value that differs from the profile is flagged, which also catches changed bank details.
- The hidden-text hole is closed at the export gate even if the visibility check misses something.
