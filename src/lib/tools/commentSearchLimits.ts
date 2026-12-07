/** The comment finder's per-visitor limit. The server enforces it (rateLimit.ts) and the page states it. */
export const COMMENT_SEARCH_LIMIT = { requests: 30, windowMinutes: 10 } as const;

export const COMMENT_SEARCH_LIMIT_COPY = `Each visitor gets ${COMMENT_SEARCH_LIMIT.requests} searches every ${COMMENT_SEARCH_LIMIT.windowMinutes} minutes`;

/** Videos each visitor loads per Pacific day. */
export const COMMENT_SEARCH_VIDEO_ALLOWANCE = 3;

/** The YouTube Data API quota resets at midnight Pacific; the video allowance follows it. */
export const COMMENT_SEARCH_DAY_TIME_ZONE = 'America/Los_Angeles';
