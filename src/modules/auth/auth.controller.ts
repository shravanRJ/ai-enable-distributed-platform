import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import { AuthService } from './auth.service.js';

const authService = new AuthService();

export async function authController(
  app: FastifyInstance,
  _opts: FastifyPluginOptions,
) {
  app.post('/login', async (request, reply) => {
    const { email, password } = request.body as {
      email: string;
      password: string;
    };

    const result = await authService.login(email, password);
    return reply.send(result);
  });
}
