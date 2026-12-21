# 0007. Fastify for the API

- Status: Proposed
- Date: 2026-12-20
- Deciders: Mihir Lathiya
- Related: [RFC 0001, section 5.2](../rfc/0001-einvoice-design.md#52-fastify)

## Context

One developer builds the api, which has about fifteen endpoints and uses JSON Schemas throughout. NestJS was the main alternative.

## Decision

Use Fastify, not NestJS. Fastify's built-in JSON Schema validation lets the canonical schemas check API bodies directly, while NestJS's modules and dependency injection would be ceremony at this size.

## Consequences

- Structure is kept by convention rather than by a framework.
- Moving to NestJS later would be a contained change.
