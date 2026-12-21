/**
 * Shared UBL serialisation for UBL-based plug-ins (RFC 0001, sections 5.4 and 7.4).
 * Output must be byte-identical for the same input, so the writer avoids
 * anything that depends on time, randomness or map ordering.
 */

export const UBL_NAMESPACES = {
  invoice: 'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2',
  creditNote: 'urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2',
  cac: 'urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2',
  cbc: 'urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2',
} as const;

export type UblRootElement = 'Invoice' | 'CreditNote';

/** A UBL element tree, built by a plug-in mapper and serialised by the writer. */
export interface UblElement {
  name: string;
  attributes?: Readonly<Record<string, string>>;
  text?: string;
  children?: readonly UblElement[];
}

export interface UblWriter {
  write(root: UblRootElement, children: readonly UblElement[]): string;
}
