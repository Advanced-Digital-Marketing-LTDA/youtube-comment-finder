import adapterNode from '@sveltejs/adapter-node';

// Passed to the `sveltekit()` plugin in vite.config.ts. The site runs as a standalone node server (docs/COOLIFY.md).

/** Where browsers POST Content-Security-Policy violation reports. */
export const CSP_REPORT_PATH = '/api/csp-report';

// Report-only: browsers report violations to CSP_REPORT_PATH and block nothing. SvelteKit adds a per-request nonce
// to its own inline scripts. 'unsafe-inline' styles cover Svelte's style attributes. The optional Umami origin is
// runtime configuration, so src/lib/server/securityHeaders.ts adds it to script-src and connect-src per request.
// frame-ancestors is enforced separately by the Content-Security-Policy header set in securityHeaders.ts.
/** @type {NonNullable<import('@sveltejs/kit/vite').Config['csp']>['reportOnly']} */
const cspReportOnly = {
	'default-src': ['self'],
	'script-src': ['self'],
	'style-src': ['self', 'unsafe-inline'],
	// YouTube thumbnails and commenter avatars.
	'img-src': ['self', 'data:', 'https://i.ytimg.com', 'https://yt3.ggpht.com'],
	'font-src': ['self'],
	'connect-src': ['self'],
	'form-action': ['self'],
	'frame-ancestors': ['none'],
	'base-uri': ['self'],
	'object-src': ['none'],
	'report-uri': [CSP_REPORT_PATH]
};

export default {
	compilerOptions: {
		runes: (/** @type {{ filename: string }} */ { filename }) => filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
		preserveComments: false
	},
	adapter: adapterNode(),
	csp: { mode: /** @type {const} */ ('auto'), reportOnly: cspReportOnly },
	alias: { $lib: 'src/lib' }
};
