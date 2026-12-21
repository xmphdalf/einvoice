/**
 * Field metadata kept beside the invoice, keyed by JSON Pointer
 * (RFC 0001, section 6.4). Mappers never see it.
 */

export type Source = 'model' | 'derived' | 'const' | 'profile' | 'user';

export type Confidence = 'high' | 'medium' | 'low';

export type ReviewStatus = 'accepted' | 'needs_review' | 'needs_confirmation' | 'confirmed';

export interface SourceLocation {
  /** 1-based page number. */
  p: number;
  /** Bounding box in page pixels: x1, y1, x2, y2. */
  box?: [number, number, number, number];
  text?: string;
  visible?: boolean;
}

export interface FieldMeta {
  src: Source;
  c?: Confidence;
  loc?: SourceLocation;
  /** The value as printed, before normalisation. */
  printed?: string;
  profileId?: string;
  status: ReviewStatus;
  why?: string[];
}

/** Map from JSON Pointer (for example "/seller/vatId") to its metadata. */
export type FieldMetaMap = Record<string, FieldMeta>;
