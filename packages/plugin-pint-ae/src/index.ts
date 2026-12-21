/**
 * PINT-AE plug-in (RFC 0001, section 7.3). Targets PINT AE Billing 1.0.4,
 * Invoice and Credit Note. B2C and self-billing are out of scope.
 */
import type { FormatPlugin } from '@einvoice/plugin-api';

export const PINT_AE_PLUGIN_ID = 'pint-ae';

/** ibt-024 must start with this value (aligned-ibrp-001-ae). */
export const PINT_AE_SPECIFICATION_ID_PREFIX = 'urn:peppol:pint:billing-1@ae-1';

/** Fixed seller electronic identifier scheme. */
export const PINT_AE_SELLER_ELECTRONIC_IDENTIFIER = '0235';

export const pintAeInfo = {
  id: PINT_AE_PLUGIN_ID,
  supportedDocTypes: ['invoice', 'credit_note'],
} as const satisfies Pick<FormatPlugin, 'id' | 'supportedDocTypes'>;
