import { describe, expect, it } from 'vitest';

import { SAMPLE_CATEGORIES } from './index.ts';

describe('sample categories', () => {
  it('plans about 30 samples', () => {
    const total = SAMPLE_CATEGORIES.reduce((sum, c) => sum + c.count, 0);
    expect(total).toBe(30);
  });
});
