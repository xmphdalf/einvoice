import { describe, expect, it } from 'vitest';

import { UBL_NAMESPACES } from './index.ts';

describe('ubl-writer', () => {
  it('exposes the UBL 2 namespaces', () => {
    expect(UBL_NAMESPACES.invoice).toMatch(/Invoice-2$/);
    expect(UBL_NAMESPACES.creditNote).toMatch(/CreditNote-2$/);
  });
});
