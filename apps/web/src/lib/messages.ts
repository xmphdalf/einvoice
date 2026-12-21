/**
 * User-facing strings live here rather than inline, so other languages can be
 * added later (RFC 0001, goal G8).
 */
export const messages = {
  appName: 'einvoice',
  tagline: 'Turn PDF and image invoices into validated structured e-invoices.',
  notice: 'This tool does not send invoices anywhere and is not certified compliance software.',
} as const;

export type Messages = typeof messages;
