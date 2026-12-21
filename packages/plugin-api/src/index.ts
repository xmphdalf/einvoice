/**
 * Contract every format plug-in implements (RFC 0001, section 7.1).
 */
import type { CanonicalInvoice, DocumentType, Source } from '@einvoice/canonical';

export type { DocumentType, Source };

export interface Gap {
  /** JSON Pointer into the canonical invoice. */
  path: string;
  /** Plain-language reason. */
  reason: string;
  blocking: boolean;
  expectedFrom: 'user' | 'profile';
}

export interface TraceEntry {
  xpath: string;
  path?: string;
  src: Source;
}

export type FindingLayer = 'schema' | 'business' | 'gap' | 'xml';

export type FindingSeverity = 'fatal' | 'warning' | 'info';

export interface Finding {
  layer: FindingLayer;
  ruleId: string;
  severity: FindingSeverity;
  officialMessage?: string;
  xpath?: string;
  path?: string;
}

export interface MapResult {
  xml: string;
  trace: TraceEntry[];
}

export interface ValidationResult {
  artefactVersion: string;
  passed: boolean;
  findings: Finding[];
}

export interface Explanation {
  title: string;
  body: string;
  fieldPaths: string[];
}

export interface FormatPlugin {
  /** Stable plug-in ID, for example "peppol-bis-3". */
  id: string;
  /** Plug-in semver. */
  version: string;
  /** Validator sidecar scenario, including the artefact version. */
  scenario: string;
  supportedDocTypes: DocumentType[];
  extensionSchema?: object;
  requiredFields(inv: CanonicalInvoice, docType: DocumentType): Gap[];
  /** Pure: no clock, randomness or network. Traces every element it writes. */
  map(inv: CanonicalInvoice, docType: DocumentType): MapResult;
  validate(xml: string): Promise<ValidationResult>;
  explain(finding: Finding): Explanation;
}
