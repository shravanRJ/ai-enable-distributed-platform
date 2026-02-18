import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import { AppService } from './app.service.js';

const appService = new AppService();

export async function appController(
  app: FastifyInstance,
  _opts: FastifyPluginOptions,
) {
  app.get('/health', async (_request, reply) => {
    return reply.send(appService.getHealth());
  });
}
