# 0004. Claude on Bedrock behind a provider interface

- Status: Proposed
- Date: 2026-12-20
- Deciders: Mihir Lathiya
- Related: [RFC 0001, section 8.6](../rfc/0001-einvoice-design.md#86-provider-interface), [section 11.1](../rfc/0001-einvoice-design.md#111-controls)

## Context

Extraction needs a model that reads document images well, returns structured output that can be forced into a schema, and has a cost that can be measured and capped. Monthly spend is capped in code (NFR-8), with a cloud billing alarm as the backstop.

## Decision

Use a pinned Claude model on AWS Bedrock, behind the `ExtractionProvider` interface in `packages/extraction`. The model ID is pinned, temperature is 0, and prompts are versioned files. Prompt version, schema version and model ID are stored on every run.

Bedrock is the default because Claude models read documents and images well in the author's experience, and billing stays inside an AWS account with budget alarms.

## Consequences

- AWS setup is needed, including an IAM user that can invoke only the pinned model.
- Data handling is only what AWS states ([Amazon Bedrock data protection](https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html)); the README makes no further claims.
- Switching provider is one class implementing `ExtractionProvider` and an eval run to qualify it.
