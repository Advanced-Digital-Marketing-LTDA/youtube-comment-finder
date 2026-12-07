/** Links back to Moderaty. Each carries UTM tags naming this site and the spot on the page the click came from. */

const MODERATY_ORIGIN = 'https://moderaty.com';

/** Where on this site a Moderaty link sits; becomes the `utm_campaign` value. */
export type ModeratyLinkSpot = 'ycf_header' | 'ycf_footer' | 'ycf_limit' | 'ycf_upsell' | 'ycf_promo' | 'ycf_signup' | 'ycf_tools';

export function moderatyUrl(path: string, spot: ModeratyLinkSpot): string {
	const url = new URL(path, MODERATY_ORIGIN);
	url.searchParams.set('utm_source', 'youtubecommentfinder.app');
	url.searchParams.set('utm_medium', 'referral');
	url.searchParams.set('utm_campaign', spot);
	return url.href;
}

export const MODERATY_LINKS = {
	signUp: moderatyUrl('/pricing', 'ycf_header'),
	home: moderatyUrl('/', 'ycf_footer')
} as const;
