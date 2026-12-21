# 0005. No transmission

- Status: Proposed
- Date: 2026-12-20
- Deciders: Mihir Lathiya
- Related: [RFC 0001, section 2.2](../rfc/0001-einvoice-design.md#22-non-goals), [section 7.3](../rfc/0001-einvoice-design.md#73-plug-in-2-pint-ae)

## Context

Sending e-invoices needs a regulated provider role on every network the tool targets: a Peppol Access Point, or in the UAE an Accredited Service Provider. Reporting tax data is likewise the provider's job.

## Decision

The tool produces files and reports only. Nothing is sent on any network and nothing is reported to any tax authority.

## Consequences

- Users bring their own provider and hand it the XML.
- The tool stays out of regulated roles, and the README and UI say plainly that it is not a transmission service or certified compliance software.
