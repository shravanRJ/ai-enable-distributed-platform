import type { FastifyInstance } from 'fastify';
import { appController } from './app.controller.js';
import { AuthModule } from './modules/auth/index.js';

export async function AppModule(app: FastifyInstance) {
  await app.register(appController);
  await app.register(AuthModule);
}
