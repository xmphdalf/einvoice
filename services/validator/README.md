# Validator sidecar

Long-lived service that runs XSD and official schematron validation per format scenario. See
[RFC 0001, section 9.2](../../docs/rfc/0001-einvoice-design.md#92-schematron-engine) and
[ADR 0002](../../docs/adr/0002-kosit-validator-as-long-lived-sidecar.md).

- Engine: KoSIT validator on a slim JRE, kept warm so conversion stays within NFR-3.
- Endpoints: validate, health, and the list of loaded scenarios.
- Runs on the private network only, with DTDs and external entities disabled.

## Artefacts

Pinned artefacts go under `artefacts/<scenario>/<version>/`, for example
`artefacts/peppol-bis-3/3.0.21/`. Each is either committed or fetched with a checksum, depending
on its license. Nothing is pinned yet.

The image and wrapper are added in milestone 2 (BIS mapping and validation).
