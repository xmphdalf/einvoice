import { describe, expect, it } from 'vitest';

import { PEPPOL_BIS_CUSTOMIZATION_ID, peppolBisInfo } from './index.ts';

describe('plugin-peppol-bis', () => {
  it('identifies itself and supports invoices and credit notes', () => {
    expect(peppolBisInfo.id).toBe('peppol-bis-3');
    expect(peppolBisInfo.supportedDocTypes).toEqual(['invoice', 'credit_note']);
  });

  it('uses the BIS Billing 3.0 customization ID', () => {
    expect(PEPPOL_BIS_CUSTOMIZATION_ID).toContain('urn:fdc:peppol.eu:2017:poacc:billing:3.0');
  });
});
