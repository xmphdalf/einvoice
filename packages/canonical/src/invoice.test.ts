import { describe, expect, it } from 'vitest';

import { CANONICAL_SCHEMA_VERSION, type CanonicalInvoice } from './index.ts';

describe('canonical invoice', () => {
  it('pins the schema version', () => {
    expect(CANONICAL_SCHEMA_VERSION).toBe('0.2');
  });

  it('accepts a minimal invoice with decimal string amounts', () => {
    const invoice: CanonicalInvoice = {
      schemaVersion: CANONICAL_SCHEMA_VERSION,
      documentType: 'invoice',
      totals: { payable: '1020.00' },
    };
    expect(invoice.totals?.payable).toBe('1020.00');
  });
});
