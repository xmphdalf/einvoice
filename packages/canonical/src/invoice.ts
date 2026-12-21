/**
 * Canonical invoice model, schema version 0.2.
 *
 * Follows EN 16931 semantics (RFC 0001, section 6). Amounts are decimal
 * strings, never JSON numbers. Every field is optional at schema level; each
 * format plug-in decides what it needs through `requiredFields()`.
 * Business term IDs marked "to confirm" in the RFC are noted below.
 */

/** Unsigned decimal string, for example "1020.00". */
export type Amount = string;

/** Signed decimal string; only `totals.rounding` uses it. */
export type SignedAmount = string;

/** ISO 8601 calendar date, YYYY-MM-DD. */
export type IsoDate = string;

export type DocumentType = 'invoice' | 'credit_note';

export interface Address {
  line1?: string;
  city?: string;
  postalCode?: string;
  subdivision?: string;
  /** ISO 3166-1 alpha-2. */
  countryCode?: string;
}

export interface ElectronicAddress {
  scheme?: string;
  value?: string;
}

export interface Party {
  name?: string;
  vatId?: string;
  legalRegistrationId?: string;
  electronicAddress?: ElectronicAddress;
  address?: Address;
}

export interface Payment {
  meansText?: string;
  iban?: string;
  accountName?: string;
}

export interface AllowanceCharge {
  kind?: 'allowance' | 'charge';
  amount?: Amount;
  reason?: string;
  vatCategory?: string;
  vatRate?: Amount;
}

/** BG-22 (to confirm). */
export interface Totals {
  /** BT-106 */
  lineNetTotal?: Amount;
  allowanceTotal?: Amount;
  chargeTotal?: Amount;
  /** BT-109 */
  taxExclusive?: Amount;
  /** BT-110 */
  taxTotal?: Amount;
  /** BT-112 */
  taxInclusive?: Amount;
  prepaid?: Amount;
  rounding?: SignedAmount;
  /** BT-115 */
  payable?: Amount;
}

/** One row of BG-23 (to confirm). */
export interface VatBreakdown {
  /** BT-116 */
  taxableAmount?: Amount;
  /** BT-117 */
  taxAmount?: Amount;
  /** BT-118 (to confirm) */
  category?: string;
  /** BT-119 (to confirm) */
  rate?: Amount;
  /** BT-120 (to confirm) */
  exemptionReason?: string;
}

/** One row of BG-25 (to confirm). */
export interface InvoiceLine {
  /** BT-126 */
  id?: string;
  /** BT-129 */
  quantity?: Amount;
  /** BT-130, UN/ECE Rec 20 or 21 */
  unitCode?: string;
  /** BT-146 */
  unitPrice?: Amount;
  allowanceAmount?: Amount;
  /** BT-131 */
  netAmount?: Amount;
  /** BT-153 */
  itemName?: string;
  /** BT-151 */
  vatCategory?: string;
  /** BT-152 (to confirm) */
  vatRate?: Amount;
}

/** BG-3 (to confirm). */
export interface PrecedingInvoice {
  number?: string;
  issueDate?: IsoDate;
}

export interface CanonicalInvoice {
  schemaVersion: typeof CANONICAL_SCHEMA_VERSION;
  /** Drives BT-3. */
  documentType?: DocumentType;
  /** BT-1 */
  invoiceNumber?: string;
  /** BT-2 */
  issueDate?: IsoDate;
  /** BT-5, ISO 4217. */
  currency?: string;
  /** BT-9 */
  dueDate?: IsoDate;
  /** BT-10 */
  buyerReference?: string;
  /** BT-13 */
  orderReference?: string;
  precedingInvoice?: PrecedingInvoice;
  /** BG-4 (to confirm). */
  seller?: Party;
  /** BG-7 (to confirm). */
  buyer?: Party;
  payment?: Payment;
  allowancesCharges?: AllowanceCharge[];
  totals?: Totals;
  vatBreakdown?: VatBreakdown[];
  lines?: InvoiceLine[];
  /** Fields with no EN 16931 term, one versioned schema per plug-in. */
  extensions?: Record<string, unknown>;
}

export const CANONICAL_SCHEMA_VERSION = '0.2';
