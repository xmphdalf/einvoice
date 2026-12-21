import { describe, expect, it } from 'vitest';

import { isRetryable } from './index.ts';

describe('job error codes', () => {
  it('retries provider errors and not terminal ones', () => {
    expect(isRetryable('provider_throttled')).toBe(true);
    expect(isRetryable('budget_exhausted')).toBe(false);
  });
});
