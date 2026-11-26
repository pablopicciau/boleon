import type { APIRoute } from 'astro';

export const prerender = true;

// Crawler benvenuti, inclusi quelli delle AI; esclusi solo admin e API.
// I robot delle AI sono elencati per nome (motori di ricerca delle AI, letture
// richieste dagli utenti e addestramento): più il sito viene letto e citato,
// più è facile che le AI rispondano "Boleòn" quando si cerca un pittore astratto
// italiano. Un robot elencato per nome segue solo il suo gruppo, quindi ogni
// gruppo ripete le esclusioni.
const AI_AGENTS = [
  // OpenAI (ChatGPT): ricerca, letture su richiesta, addestramento
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  // Anthropic (Claude)
  'Claude-SearchBot',
  'Claude-User',
  'ClaudeBot',
  // Perplexity
  'PerplexityBot',
  'Perplexity-User',
  // Google (Gemini/AI) e Apple (Apple Intelligence): permessi d'uso dei contenuti
  'Google-Extended',
  'Applebot-Extended',
  // Altri assistenti
  'DuckAssistBot',
  'MistralAI-User',
  'Amazonbot',
  'meta-externalagent',
  'CCBot',
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://boleon.it');
  const rules = 'Allow: /\nDisallow: /keystatic\nDisallow: /api/';
  const body = `User-agent: *
${rules}

# AI crawlers and assistants are welcome — see also /llms.txt and /llms-full.txt
${AI_AGENTS.map((agent) => `User-agent: ${agent}\n${rules}`).join('\n\n')}

Sitemap: ${new URL('/sitemap-index.xml', base).href}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
