import type { FastifyInstance } from 'fastify';
import { authController } from './auth.controller.js';

export async function AuthModule(app: FastifyInstance) {
  await app.register(authController, { prefix: '/api/auth' });
}
