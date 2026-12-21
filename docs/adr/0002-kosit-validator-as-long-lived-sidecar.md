# 0002. KoSIT validator as a long-lived sidecar

- Status: Proposed
- Date: 2026-12-20
- Deciders: Mihir Lathiya
- Related: [RFC 0001, section 9.2](../rfc/0001-einvoice-design.md#92-schematron-engine), [services/validator](../../services/validator/README.md)

## Context

The official validation rules for the target formats are schematron, and the established open-source engines are Java: KoSIT's validator with the BIS configuration, which runs schematron scenarios on Java 11 or later ([KoSIT validator-configuration-bis](https://github.com/itplr-kosit/validator-configuration-bis)), and phive, Apache 2.0, with Peppol rule sets ([phive](https://github.com/phax/phive)). Conversion and validation must finish within 5 seconds at p95 (NFR-3).

Options considered:

- Schematron compiled to XSLT and run from Node with SaxonJS. One language, but the compile tooling's license and XSLT version support are unchecked, scenario handling that KoSIT already has would be rebuilt, and every failure would raise the question of whether our setup or the invoice is wrong.
- KoSIT as a CLI subprocess per conversion. Simplest, but each call pays JVM start and rule loading, likely seconds, which threatens NFR-3.
- KoSIT as a long-lived service: the engine and artefacts others use, kept warm.

## Decision

Run KoSIT as a long-lived sidecar. If the pinned KoSIT version has a daemon or HTTP mode of its own, the sidecar is just that; otherwise it is a thin Java wrapper of about a hundred lines. `packages/validator-client` parses KoSIT's report into findings in TypeScript. phive is not integrated; it is the spike option if KoSIT cannot load PINT-AE artefacts.

The sidecar exposes validate, health and the list of loaded scenarios. Artefacts are pinned under `services/validator/artefacts/<scenario>/<version>/`. DTDs and external entities are off, and it runs on the private network only, always on, with 512 MB to 1 GB.

## Consequences

- Validation uses the same engine and artefacts as others in the ecosystem, so a failure points at the invoice rather than our setup.
- A JVM is always on, which costs memory and hosting money, and the repository carries a second runtime.
- Whether KoSIT has a daemon mode, and whether it can load PINT-AE artefacts, are open until milestones 2 and 7.
