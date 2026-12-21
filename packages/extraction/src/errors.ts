/** Job error codes and whether the queue retries them (RFC 0001, section 8.5). */
export const JOB_ERROR_CODES = {
  provider_throttled: { retryable: true },
  provider_5xx: { retryable: true },
  provider_timeout: { retryable: true },
  worker_lost: { retryable: true },
  schema_invalid: { retryable: false },
  output_truncated: { retryable: false },
  budget_exhausted: { retryable: false },
  call_cap_reached: { retryable: false },
  job_deadline: { retryable: false },
} as const satisfies Record<string, { retryable: boolean }>;

export type JobErrorCode = keyof typeof JOB_ERROR_CODES;

export function isRetryable(code: JobErrorCode): boolean {
  return JOB_ERROR_CODES[code].retryable;
}
