import { EXTRACTION_QUEUE, WORKER_CONCURRENCY } from './config.ts';

// The pg-boss consumer is added with the extraction pipeline (RFC 0001, section 8).
console.info(
  JSON.stringify({
    msg: 'worker started',
    queue: EXTRACTION_QUEUE,
    concurrency: WORKER_CONCURRENCY,
  }),
);
