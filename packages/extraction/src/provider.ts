/**
 * Provider-neutral interface for the extraction model (RFC 0001, section 8.6).
 * A new provider is one implementation of this interface plus an eval run.
 */

export interface ExtractionPage {
  image: Uint8Array;
  text?: string;
}

export interface ExtractionRequest {
  systemPrompt: string;
  schema: object;
  pages: ExtractionPage[];
  maxOutputTokens: number;
  timeoutMs: number;
}

export type StopReason = 'end' | 'max_tokens' | 'other';

export interface ExtractionUsage {
  inputTokens: number;
  outputTokens: number;
}

export interface ExtractionResponse {
  json: unknown;
  stopReason: StopReason;
  usage: ExtractionUsage;
  raw: string;
}

export interface ExtractionProvider {
  id: string;
  modelId: string;
  extract(req: ExtractionRequest): Promise<ExtractionResponse>;
}
