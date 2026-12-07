import { siteOrigin } from '$lib/server/siteIndex';
import { loadSearchPage } from '$lib/server/commentSearchPage';
import type { PageServerLoad } from './$types';

/** Further pages come from /api/tools/comment-search. */
export const load: PageServerLoad = async ({ url, getClientAddress, setHeaders }) => {
	// A search result page is never indexed; the canonical tag points at the bare page.
	if (url.searchParams.has('v')) setHeaders({ 'X-Robots-Tag': 'noindex' });
	const data = await loadSearchPage(url, { clientAddress: getClientAddress() });
	return { siteOrigin: siteOrigin(), ...data };
};
