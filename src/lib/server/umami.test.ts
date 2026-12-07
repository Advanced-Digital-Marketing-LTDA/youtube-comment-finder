import { beforeEach, describe, expect, it, vi } from 'vitest';

const env = vi.hoisted(() => ({}) as Record<string, string | undefined>);
vi.mock('$env/dynamic/private', () => ({ env }));

import { umamiConfig } from './umami';

const ID = '0F8C2B1E-3D4A-4B5C-8D6E-7F8091A2B3C4';

beforeEach(() => {
	for (const key of Object.keys(env)) delete env[key];
});

describe('umamiConfig', () => {
	it.each([[undefined, undefined], ['', '']])('is off when neither variable is set (%j)', (url, id) => {
		env.UMAMI_URL = url;
		env.UMAMI_WEBSITE_ID = id;
		expect(umamiConfig()).toBeNull();
	});

	it('returns the script URL, the lower-cased website id and the origin when both are set', () => {
		env.UMAMI_URL = 'https://stats.example.com';
		env.UMAMI_WEBSITE_ID = ID;
		expect(umamiConfig()).toEqual({ scriptSrc: 'https://stats.example.com/script.js', websiteId: ID.toLowerCase(), origin: 'https://stats.example.com' });
	});

	it.each([
		[{ UMAMI_URL: 'https://stats.example.com' }, 'both UMAMI_URL and UMAMI_WEBSITE_ID'],
		[{ UMAMI_WEBSITE_ID: ID }, 'both UMAMI_URL and UMAMI_WEBSITE_ID'],
		[{ UMAMI_URL: 'http://stats.example.com', UMAMI_WEBSITE_ID: ID }, 'bare https origin'],
		[{ UMAMI_URL: 'https://stats.example.com/umami', UMAMI_WEBSITE_ID: ID }, 'bare https origin'],
		[{ UMAMI_URL: 'not a url', UMAMI_WEBSITE_ID: ID }, 'bare https origin'],
		[{ UMAMI_URL: 'https://stats.example.com', UMAMI_WEBSITE_ID: 'site-1' }, 'website UUID']
	])('fails loudly on a half-done or invalid setup %j', (settings, message) => {
		Object.assign(env, settings);
		expect(() => umamiConfig()).toThrow(message);
	});
});
