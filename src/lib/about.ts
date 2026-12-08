import { OPERATOR } from '$lib/legal';
import { COMMENT_SEARCH_VIDEO_ALLOWANCE } from '$lib/tools/commentSearchLimits';

export const ABOUT_PAGE = {
	path: '/about/',
	title: 'Find the comment. Skip the scroll.',
	metaTitle: 'About',
	description: 'YouTubeCommentFinder.app searches the public comments on any YouTube video or Short by keyword. Free, no account, run by Advanced Digital Marketing LTDA.',
	paragraphs: [
		'YouTubeCommentFinder.app searches the public comments on any YouTube video or Short by keyword, phrase or @mention. Paste a link, type what you remember, and get the matching comments with who wrote them and when.',
		'YouTube has no search box for the comments on someone else’s video, so hunting down the Ackchyually Guy in a 4,000-comment thread means a lot of scrolling. This fixes that.',
		`It’s free with no account: ${COMMENT_SEARCH_VIDEO_ALLOWANCE} videos a day per visitor, reset at midnight Pacific. It only reads public comments through the YouTube Data API and doesn’t store them.`,
		`It’s run by ${OPERATOR.name}, the company behind Moderaty, a YouTube comment moderation tool.`
	]
} as const;
