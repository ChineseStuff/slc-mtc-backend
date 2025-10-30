import Fastify from 'fastify';
import { env } from './config/env.js';

const server = Fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
        colorize: true,
      },
    },
  },
});

server.get('/health', async (_req, reply) => {
  return reply.send({ status: 'ok', timestamp: new Date() });
});

const start = async () => {
  try {
    await server.listen({ port: env.port, host: env.host });
    server.log.info(`Server listening on http://${env.host}:${env.port}`);
    server.log.info(`Environment: ${process.env.NODE_ENV ?? 'development'}`);
  } catch (err) {
    server.log.error(err, 'Failed to start server:');
    process.exit(1);
  }
};

await start();
