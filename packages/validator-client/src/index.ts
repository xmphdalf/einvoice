/**
 * Client for the validator sidecar (RFC 0001, section 9.2). The sidecar
 * exposes validate, health and the list of loaded scenarios; this package
 * turns its report into findings.
 */
import type { Finding } from '@einvoice/plugin-api';

export interface ValidatorReport {
  scenario: string;
  artefactVersion: string;
  passed: boolean;
  findings: Finding[];
}

export interface ValidatorClient {
  validate(scenario: string, xml: string): Promise<ValidatorReport>;
  health(): Promise<boolean>;
  scenarios(): Promise<string[]>;
}

export interface ValidatorClientOptions {
  baseUrl: string;
  timeoutMs?: number;
}
