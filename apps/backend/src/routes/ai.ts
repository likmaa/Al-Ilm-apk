import { FastifyInstance } from 'fastify';
import OpenAI from 'openai';

// Initialize OpenAI client if API key is present
const openai = process.env.OPENAI_API_KEY
    ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    : null;

interface GenerateImageBody {
    prompt: string;
}

export const aiRoutes = (fastify: FastifyInstance) => {
    fastify.post('/api/ai/generate', async (request, reply) => {
        try {
            const { prompt } = request.body as GenerateImageBody;

            if (!prompt) {
                return reply.status(400).send({ error: 'Prompt is required' });
            }

            console.log(`[AI Gen] Generating image for prompt: "${prompt}"`);

            // Mock response if no API key is set
            if (!openai) {
                console.warn('[AI Gen] No OPENAI_API_KEY found. Returning mock image after simulated delay.');
                await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate API delay
                return {
                    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba',
                    prompt,
                    mode: 'mock'
                };
            }

            // Real OpenAI API call
            const response = await openai.images.generate({
                model: "dall-e-3",
                prompt: `A beautiful cinematic background for a Quran video: ${prompt}. Vertical format, majestic lighting, no text, ultra detailed.`,
                n: 1,
                size: "1024x1792", // Vertical format
            });

            const imageUrl = response.data?.[0]?.url;

            if (!imageUrl) {
                throw new Error('Failed to retrieve image URL from OpenAI response');
            }

            return {
                imageUrl,
                prompt,
                mode: 'real'
            };

        } catch (error: any) {
            console.error('[AI Gen] Error generating image:', error);
            return reply.status(500).send({
                error: 'Failed to generate image',
                details: error.message
            });
        }
    });
};
