import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '../lib/llms';

export const prerender = true;

// llms.txt: riassunto del sito in markdown per gli assistenti AI (https://llmstxt.org).
export const GET: APIRoute = async ({ site }) =>
  new Response(await buildLlmsTxt(site ?? new URL('https://boleon.it')), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
