/**
 * Made-up sample invoices for tests and evals (RFC 0001, section 12.1).
 * Only fictional parties and random identifiers belong here.
 */

export interface SampleCategory {
  id: string;
  label: string;
  count: number;
}

export const SAMPLE_CATEGORIES: readonly SampleCategory[] = [
  { id: 'standard-digital', label: 'Standard, digital', count: 6 },
  { id: 'credit-note', label: 'Credit note', count: 3 },
  { id: 'document-allowance-charge', label: 'Document-level discount or charge', count: 2 },
  { id: 'non-eur', label: 'Non-EUR (USD, GBP)', count: 2 },
  { id: 'zero-rated-exempt', label: 'Zero-rated or exempt lines', count: 2 },
  { id: 'reverse-charge', label: 'Reverse charge', count: 2 },
  { id: 'multi-page', label: 'Multi-page, 25+ lines', count: 3 },
  { id: 'scanned', label: 'Scanned, 200 to 300 dpi', count: 4 },
  { id: 'phone-photo', label: 'Phone photos', count: 2 },
  { id: 'stamps-handwriting', label: 'Stamps or handwriting', count: 1 },
  { id: 'broken', label: 'Broken on purpose', count: 3 },
];
