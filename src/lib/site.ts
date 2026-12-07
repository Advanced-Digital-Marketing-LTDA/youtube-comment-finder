import { ABOUT_PAGE } from '$lib/about';
import { PRIVACY_PAGE, TERMS_PAGE } from '$lib/legal';

/** The site's name, shown as the header wordmark and in page titles. */
export const SITE_NAME = 'YouTubeCommentFinder.app';

/** The public pages, in sitemap order, with the labels the footer shows. */
export const SITE_PAGES = {
	home: { path: '/', label: 'YouTube Comment Finder' },
	about: { path: ABOUT_PAGE.path, label: 'About' },
	terms: { path: TERMS_PAGE.path, label: 'Terms of Service' },
	privacy: { path: PRIVACY_PAGE.path, label: 'Privacy Policy' }
} as const;
