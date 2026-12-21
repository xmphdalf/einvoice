import { describe, expect, it } from 'vitest';

import type { ValidatorReport } from './index.ts';

describe('validator-client', () => {
  it('reports findings in the shared Finding shape', () => {
    const report: ValidatorReport = {
      scenario: 'example@0',
      artefactVersion: '0',
      passed: false,
      findings: [{ layer: 'xml', ruleId: 'example', severity: 'fatal' }],
    };
    expect(report.findings[0]?.layer).toBe('xml');
  });
});
