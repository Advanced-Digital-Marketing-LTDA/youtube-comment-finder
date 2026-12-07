import { beforeEach, describe, expect, test, vi } from 'vitest';

const env = vi.hoisted(() => ({ APP_URL: 'https://youtubecommentfinder.app' as string | undefined }));
vi.mock('$env/dynamic/private', () => ({ env }));

import { llmsTxt, robotsTxt, siteOrigin, sitemapXml } from './siteIndex';

beforeEach(() => {
	env.APP_URL = 'https://youtubecommentfinder.app';
});

describe('siteOrigin', () => {
	test('returns the configured origin', () => {
		expect(siteOrigin()).toBe('https://youtubecommentfinder.app');
	});

	test.each([undefined, '', 'youtubecommentfinder.app', 'https://youtubecommentfinder.app/finder', 'https://x.app/?a=1', 'ftp://x.app'])('fails loudly on %j', (value) => {
		env.APP_URL = value;
		expect(() => siteOrigin()).toThrow();
	});
});

test('the sitemap lists exactly the four public pages on the configured origin', () => {
	const locs = [...sitemapXml().matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
	expect(locs).toEqual(['/', '/about/', '/terms/', '/privacy/'].map((path) => `https://youtubecommentfinder.app${path}`));
});

test('robots.txt bars only /api and points at the sitemap', () => {
	expect(robotsTxt()).toBe('User-agent: *\nDisallow: /api/\n\nSitemap: https://youtubecommentfinder.app/sitemap.xml\n');
});

test('llms.txt links every public page on the configured origin and never names Moderaty', () => {
	const text = llmsTxt();
	for (const path of ['/', '/about/', '/terms/', '/privacy/', '/sitemap.xml']) expect(text).toContain(`](https://youtubecommentfinder.app${path})`);
	expect(text).not.toMatch(/moderaty/i);
});
