import { describe, expect, it } from 'vitest';

import type { Finding, FormatPlugin } from './index.ts';

describe('plugin-api', () => {
  it('describes a plug-in through the FormatPlugin interface', () => {
    const finding: Finding = { layer: 'gap', ruleId: 'example', severity: 'warning' };
    const plugin: FormatPlugin = {
      id: 'example',
      version: '0.0.0',
      scenario: 'example@0',
      supportedDocTypes: ['invoice'],
      requiredFields: () => [],
      map: () => ({ xml: '', trace: [] }),
      validate: () => Promise.resolve({ artefactVersion: '0', passed: true, findings: [] }),
      explain: (f) => ({ title: f.ruleId, body: '', fieldPaths: [] }),
    };

    expect(plugin.explain(finding).title).toBe('example');
  });
});
