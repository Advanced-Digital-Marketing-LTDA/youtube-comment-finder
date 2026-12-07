import type { UmamiConfig } from '$lib/server/umami';

/**
 * Response security headers applied to every response that leaves handle() (src/hooks.server.ts). Static files the
 * adapter serves before handle() runs (/_app/immutable, static/) don't pass through here.
 *
 * - HSTS: one year, no includeSubDomains and no preload, so the policy can still be withdrawn.
 * - frame-ancestors is the only enforced CSP directive. The full policy is report-only (`csp` in
 *   sveltekit.options.js); this module adds the optional Umami origin to its script-src and connect-src.
 * - Permissions-Policy denies only features no page uses.
 */
export const SECURITY_HEADERS: Readonly<Record<string, string>> = Object.freeze({
	'Strict-Transport-Security': 'max-age=31536000',
	'X-Content-Type-Options': 'nosniff',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'X-Frame-Options': 'DENY',
	'Content-Security-Policy': "frame-ancestors 'none'",
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
});

const REPORT_ONLY_HEADER = 'content-security-policy-report-only';

/** Appends a source to one directive of a policy; a policy without that directive is a config error. */
export function addSource(policy: string, directiveName: string, source: string): string {
	const directives = policy.split(';').map((directive) => directive.trim()).filter(Boolean);
	const index = directives.findIndex((directive) => directive.split(/\s+/)[0] === directiveName);
	if (index === -1) throw new Error(`report-only CSP has no ${directiveName} directive`);
	return directives.map((directive, i) => (i === index ? `${directive} ${source}` : directive)).join('; ');
}

export function applySecurityHeaders(headers: Headers, umami: UmamiConfig | null): void {
	for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
	const policy = headers.get(REPORT_ONLY_HEADER);
	if (policy === null || umami === null) return;
	headers.set(REPORT_ONLY_HEADER, addSource(addSource(policy, 'script-src', umami.origin), 'connect-src', umami.origin));
}
