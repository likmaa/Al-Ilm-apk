import { FastifyInstance } from 'fastify';
import { aiRoutes } from './ai';

export const registerRoutes = (fastify: FastifyInstance) => {
    fastify.get('/api', async () => {
        return { message: 'Al-Ilm API is running' };
    });

    // Register AI routes
    aiRoutes(fastify);
};
