import { index, integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Fixed-window request limits for the finder, keyed by an HMAC of the visitor's IP. Rows whose window ended are
// swept in batches on each use.
export const publicToolRateLimits = sqliteTable('public_tool_rate_limits', {
	scope: text('scope').notNull(), // which tool counts the request, e.g. 'comment-search'
	visitorHash: text('visitor_hash').notNull(), // hex HMAC-SHA256 of the client IP
	windowStart: text('window_start').notNull(), // ISO instant the current fixed window opened
	count: integer('count').notNull() // requests counted in the current window
}, (table) => [
	primaryKey({ columns: [table.scope, table.visitorHash] }),
	index('public_tool_rate_limits_window_idx').on(table.windowStart)
]);

// The daily video allowance: which videos each visitor loaded on one Pacific calendar day. Rows from past days are
// swept in batches on each use.
export const publicToolVideoUses = sqliteTable('public_tool_video_uses', {
	scope: text('scope').notNull(), // 'comment-search-visitor'
	subjectHash: text('subject_hash').notNull(), // hex HMAC-SHA256 of the client IP
	day: text('day').notNull(), // Pacific calendar day, YYYY-MM-DD
	videoId: text('video_id').notNull() // public YouTube video id
}, (table) => [
	primaryKey({ columns: [table.scope, table.subjectHash, table.day, table.videoId] }),
	index('public_tool_video_uses_day_idx').on(table.day)
]);
