/** Queue name the api inserts extraction jobs into (RFC 0001, section 5.1). */
export const EXTRACTION_QUEUE = 'extraction';

/** Concurrent jobs per worker (NFR-9). */
export const WORKER_CONCURRENCY = 2;

/** Hard deadline per job, from first fetch (section 8.5). */
export const JOB_DEADLINE_MS = 8 * 60 * 1000;
