import type { APIRoute } from 'astro';

// L'URL du sitemap suit `site` (astro.config.mjs).
export const GET: APIRoute = ({ site }) => {
	if (!site) throw new Error('`site` doit être défini dans astro.config.mjs pour générer robots.txt.');

	const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('sitemap-index.xml', site).href}`, ''].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
