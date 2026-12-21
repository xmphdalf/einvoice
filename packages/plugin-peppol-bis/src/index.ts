/**
 * Peppol BIS Billing 3.0 plug-in (RFC 0001, section 7.2).
 * UBL Invoice for type code 380 and UBL CreditNote for 381.
 * The artefact version is pinned when the mapper is built (section 7.4).
 */
import type { FormatPlugin } from '@einvoice/plugin-api';

export const PEPPOL_BIS_PLUGIN_ID = 'peppol-bis-3';

/** BT-24 must begin with this value (PEPPOL-EN16931-R004). */
export const PEPPOL_BIS_CUSTOMIZATION_ID =
  'urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0';

/** Default Profile ID. */
export const PEPPOL_BIS_PROFILE_ID = 'urn:fdc:peppol.eu:2017:poacc:billing:01:1.0';

export const peppolBisInfo = {
  id: PEPPOL_BIS_PLUGIN_ID,
  supportedDocTypes: ['invoice', 'credit_note'],
} as const satisfies Pick<FormatPlugin, 'id' | 'supportedDocTypes'>;
