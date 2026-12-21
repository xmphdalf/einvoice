import { describe, expect, it } from 'vitest';

import { messages } from './messages.ts';

describe('web messages', () => {
  it('states that the tool does not transmit invoices', () => {
    expect(messages.notice).toContain('does not send invoices');
  });
});
