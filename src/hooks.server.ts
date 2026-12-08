import type { Handle } from '@sveltejs/kit/hooks';
import { dropShadowedFallbackTitle } from '$lib/server/documentTitle';
import { applySecurityHeaders } from '$lib/server/securityHeaders';
import { umamiConfig } from '$lib/server/umami';

// Read once at start: a half-done Umami setup stops the server from starting instead of failing on every page.
const umami = umamiConfig();

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event, { transformPageChunk: ({ html, done }) => (done ? dropShadowedFallbackTitle(html) : html) });
	const headers = new Headers(response.headers);
	applySecurityHeaders(headers, umami);
	return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
};
