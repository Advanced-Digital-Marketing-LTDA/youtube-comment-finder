import { error } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { SITE_NAME, SITE_PAGES } from '$lib/site';
import { YOUTUBE_COMMENT_SEARCHER } from '$lib/tools/youtube-comment-search-content';

/** The configured public origin (APP_URL), e.g. https://youtubecommentfinder.app. Anything else fails loudly. */
export function siteOrigin(): string {
	if (!env.APP_URL) throw error(500, 'APP_URL is not configured');
	const parsed = URL.parse(env.APP_URL);
	if (
		!parsed ||
		(parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
		parsed.username ||
		parsed.password ||
		parsed.pathname !== '/' ||
		env.APP_URL.includes('?') ||
		env.APP_URL.includes('#')
	) {
		throw error(500, 'APP_URL is not configured as a valid absolute http(s) origin');
	}
	return parsed.origin;
}

/** Only /api is barred; every page is crawlable. */
export function robotsTxt(): string {
	return ['User-agent: *', 'Disallow: /api/', '', `Sitemap: ${new URL('/sitemap.xml', siteOrigin()).href}`, ''].join('\n');
}

export function sitemapXml(): string {
	const base = siteOrigin();
	const urls = Object.values(SITE_PAGES)
		.map((page) => `\t<url><loc>${new URL(page.path, base).href}</loc></url>`)
		.join('\n');
	return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', urls, '</urlset>', ''].join('\n');
}

/** Markdown per llmstxt.org. */
export function llmsTxt(): string {
	const base = siteOrigin();
	const link = (path: string) => new URL(path, base).href;
	return [
		`# ${SITE_NAME}`,
		'',
		`> ${YOUTUBE_COMMENT_SEARCHER.description}`,
		'',
		'## Pages',
		'',
		`- [${YOUTUBE_COMMENT_SEARCHER.title}](${link(SITE_PAGES.home.path)}): search the public comments on any YouTube video by keyword`,
		`- [${SITE_PAGES.about.label}](${link(SITE_PAGES.about.path)}): what the site does and who runs it`,
		'',
		'## Legal',
		'',
		`- [${SITE_PAGES.terms.label}](${link(SITE_PAGES.terms.path)})`,
		`- [${SITE_PAGES.privacy.label}](${link(SITE_PAGES.privacy.path)})`,
		'',
		'## Optional',
		'',
		`- [Sitemap](${link('/sitemap.xml')})`,
		`- [robots.txt](${link('/robots.txt')})`,
		''
	].join('\n');
}

/** Load for the static pages: they only need the configured origin for their canonical URL. */
export const loadSiteOrigin = () => ({ siteOrigin: siteOrigin() });
