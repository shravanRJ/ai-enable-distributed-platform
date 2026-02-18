import { buildApp } from './app.js';

const PORT = Number(process.env.PORT) || 3100;

async function bootstrap() {
  const app = await buildApp();
  try {
    await app.listen({ port: PORT, host: '0.0.0.0' });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

bootstrap();
