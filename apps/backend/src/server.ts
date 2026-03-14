import Fastify from 'fastify';
import { registerRoutes } from './routes/index';

export const buildServer = async () => {
    const fastify = Fastify({
        logger: true,
    });

    // Health check
    fastify.get('/health', async () => {
        return { status: 'OK', timestamp: new Date().toISOString() };
    });

    registerRoutes(fastify);

    return fastify;
};
