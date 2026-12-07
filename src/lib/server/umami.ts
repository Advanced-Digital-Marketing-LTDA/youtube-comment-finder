import { env } from '$env/dynamic/private';

/** What the layout needs to render the Umami tracker tag. */
export interface UmamiConfig {
	/** The tracker script, `<UMAMI_URL>/script.js`. */
	scriptSrc: string;
	websiteId: string;
	/** The Umami server's origin, added to the CSP. */
	origin: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Umami is off until both UMAMI_URL and UMAMI_WEBSITE_ID are set; then the layout renders the tracker tag. Only one
 * of them set, a URL that isn't a bare https origin, or a website id that isn't a UUID throws, so a half-done setup
 * fails loudly instead of tracking nothing quietly.
 */
export function umamiConfig(): UmamiConfig | null {
	const url = env.UMAMI_URL ?? '';
	const websiteId = env.UMAMI_WEBSITE_ID ?? '';
	if (!url && !websiteId) return null;
	if (!url || !websiteId) throw new Error('Umami needs both UMAMI_URL and UMAMI_WEBSITE_ID, or neither');
	const parsed = URL.parse(url);
	if (!parsed || parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.pathname !== '/' || parsed.search || parsed.hash) {
		throw new Error('UMAMI_URL must be a bare https origin, e.g. https://umami.example.com');
	}
	if (!UUID.test(websiteId)) throw new Error('UMAMI_WEBSITE_ID must be the website UUID from Umami');
	return { scriptSrc: new URL('/script.js', parsed.origin).href, websiteId: websiteId.toLowerCase(), origin: parsed.origin };
}
