import { describe, expect, it } from 'vitest';

import { PINT_AE_SPECIFICATION_ID_PREFIX, pintAeInfo } from './index.ts';

describe('plugin-pint-ae', () => {
  it('identifies itself', () => {
    expect(pintAeInfo.id).toBe('pint-ae');
  });

  it('uses the PINT AE specification identifier', () => {
    expect(PINT_AE_SPECIFICATION_ID_PREFIX).toBe('urn:peppol:pint:billing-1@ae-1');
  });
});
