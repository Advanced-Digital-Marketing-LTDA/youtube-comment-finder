import type { RequestHandler } from '@sveltejs/kit';
import { llmsTxt } from '$lib/server/siteIndex';

export const GET: RequestHandler = () => new Response(llmsTxt(), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
