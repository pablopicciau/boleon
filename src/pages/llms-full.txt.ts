import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '../lib/llms';

export const prerender = true;

// llms-full.txt: come llms.txt, più la scheda dell'artista, la storia originale
// in italiano e le descrizioni complete delle opere (per le AI che lo leggono).
export const GET: APIRoute = async ({ site }) =>
  new Response(await buildLlmsTxt(site ?? new URL('https://boleon.it'), true), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
