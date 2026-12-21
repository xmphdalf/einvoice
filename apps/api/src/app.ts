import Fastify, { type FastifyInstance, type FastifyServerOptions } from 'fastify';

/**
 * Builds the API server (RFC 0001, sections 5.2 and 10.2). Routes are added
 * per resource as they are implemented; only the health check exists so far.
 */
export function buildApp(options: FastifyServerOptions = {}): FastifyInstance {
  const app = Fastify(options);

  app.get('/health', () => ({ status: 'ok' }));

  return app;
}
