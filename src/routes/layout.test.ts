import { createRawSnippet } from 'svelte';
import { render } from 'svelte/server';
import { expect, test } from 'vitest';
import Layout from './+layout.svelte';

const UTM = { utm_source: 'youtubecommentfinder.app', utm_medium: 'referral' };
const children = createRawSnippet(() => ({ render: () => '<p>page</p>' }));
const UMAMI = { scriptSrc: 'https://stats.example.com/script.js', websiteId: '0f8c2b1e-3d4a-4b5c-8d6e-7f8091a2b3c4', origin: 'https://stats.example.com' };

const rendered = (umami: typeof UMAMI | null = null) => render(Layout, { props: { data: { umami }, children } as never });

function links(html: string): { href: string; text: string }[] {
	return [...html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/g)].map(([, href, text]) => ({ href: href.replaceAll('&amp;', '&'), text: text.trim() }));
}

function moderatyLink(href: string, path: string, campaign: string): void {
	const url = new URL(href);
	expect(url.origin + url.pathname).toBe(`https://moderaty.com${path}`);
	expect(Object.fromEntries(url.searchParams)).toEqual({ ...UTM, utm_campaign: campaign });
}

test('the header holds only the text wordmark, linking home, and the sign-up button to Moderaty pricing', () => {
	const header = rendered().body.match(/<header class="nav[\s\S]*?<\/header>/)?.[0] ?? '';
	const found = links(header);
	expect(found.map((link) => link.text)).toEqual(['YouTubeCommentFinder.app', 'Sign up']);
	expect(found[0].href).toBe('/');
	moderatyLink(found[1].href, '/pricing', 'ycf_header');
	expect(header).not.toMatch(/<svg|<img/);
});

test('the footer holds only the moderation tool link and the three site pages', () => {
	const footer = rendered().body.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
	const found = links(footer);
	expect(found.map((link) => link.text)).toEqual(['YouTube Comment Moderation Tool', 'Terms of Service', 'About', 'Privacy Policy']);
	moderatyLink(found[0].href, '/', 'ycf_footer');
	expect(found.slice(1).map((link) => link.href)).toEqual(['/terms/', '/about/', '/privacy/']);
});

test('no page text names Moderaty; it appears only in link addresses', () => {
	const { body } = rendered();
	expect(body.replace(/href="[^"]*"/g, '')).not.toMatch(/moderaty/i);
});

test('no analytics script loads while Umami is off', () => {
	expect(rendered().head).not.toContain('<script');
});

test('the Umami tracker tag loads once it is configured', () => {
	expect(rendered(UMAMI).head).toMatch(/<script defer(?:="")? src="https:\/\/stats\.example\.com\/script\.js" data-website-id="0f8c2b1e-3d4a-4b5c-8d6e-7f8091a2b3c4"><\/script>/);
});
