import { describe, expect, it } from 'vitest';

import { JOB_DEADLINE_MS, WORKER_CONCURRENCY } from './config.ts';

describe('worker config', () => {
  it('runs two jobs at a time with an eight-minute deadline', () => {
    expect(WORKER_CONCURRENCY).toBe(2);
    expect(JOB_DEADLINE_MS).toBe(480_000);
  });
});
