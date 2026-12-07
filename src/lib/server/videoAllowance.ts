import { and, count, eq, sql } from 'drizzle-orm';
import type { Db } from '$lib/server/db';
import { publicToolVideoUses } from '$lib/server/db/schema';
import { visitorHash } from '$lib/server/rateLimit';
import { COMMENT_SEARCH_DAY_TIME_ZONE, COMMENT_SEARCH_VIDEO_ALLOWANCE } from '$lib/tools/commentSearchLimits';
import type { VideoAllowance } from '$lib/tools/commentSearchTypes';

/**
 * The comment finder's daily video allowance. A visitor is an HMAC of the client IP keyed with ENCRYPTION_KEY, so
 * the table never holds an IP. A day is a Pacific calendar day, matching the YouTube quota reset. Each claim also
 * deletes a bounded batch of rows from past days.
 */

/** Who is asking: a visitor known only by IP address. */
export interface FinderRequester {
	clientAddress: string;
}

const SCOPE = 'comment-search-visitor';

/** Rows swept per claim. */
const SWEEP_BATCH = 50;

const PACIFIC_DAY = new Intl.DateTimeFormat('en-CA', { timeZone: COMMENT_SEARCH_DAY_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });

/** The Pacific calendar day of an instant, as YYYY-MM-DD. */
export function pacificDay(nowMs: number): string {
	return PACIFIC_DAY.format(new Date(nowMs));
}

async function usedToday(db: Db, subjectHash: string, day: string): Promise<number> {
	const row = await db
		.select({ used: count() })
		.from(publicToolVideoUses)
		.where(and(eq(publicToolVideoUses.scope, SCOPE), eq(publicToolVideoUses.subjectHash, subjectHash), eq(publicToolVideoUses.day, day)))
		.get();
	if (!row) throw new Error('video allowance count returned no row');
	return row.used;
}

/** How many videos the visitor has loaded today, and how many they get. */
export async function readVideoAllowance(db: Db, requester: FinderRequester, nowMs: number): Promise<VideoAllowance> {
	return { used: await usedToday(db, visitorHash(requester.clientAddress), pacificDay(nowMs)), limit: COMMENT_SEARCH_VIDEO_ALLOWANCE };
}

/**
 * Counts the video against the visitor's allowance for today. A video already counted today is always allowed;
 * a new one only while the allowance has room. The insert checks the count in the same statement, so two parallel
 * claims can't both take the last slot.
 */
export async function claimVideo(db: Db, requester: FinderRequester, videoId: string, nowMs: number): Promise<{ allowed: boolean; allowance: VideoAllowance }> {
	const subjectHash = visitorHash(requester.clientAddress);
	const day = pacificDay(nowMs);
	await db.run(sql`DELETE FROM public_tool_video_uses WHERE rowid IN (SELECT rowid FROM public_tool_video_uses WHERE day < ${day} LIMIT ${SWEEP_BATCH})`);
	await db.run(sql`
		INSERT INTO public_tool_video_uses (scope, subject_hash, day, video_id)
		SELECT ${SCOPE}, ${subjectHash}, ${day}, ${videoId}
		WHERE (SELECT COUNT(*) FROM public_tool_video_uses WHERE scope = ${SCOPE} AND subject_hash = ${subjectHash} AND day = ${day}) < ${COMMENT_SEARCH_VIDEO_ALLOWANCE}
		ON CONFLICT DO NOTHING`);
	const claimed = await db
		.select({ videoId: publicToolVideoUses.videoId })
		.from(publicToolVideoUses)
		.where(and(eq(publicToolVideoUses.scope, SCOPE), eq(publicToolVideoUses.subjectHash, subjectHash), eq(publicToolVideoUses.day, day), eq(publicToolVideoUses.videoId, videoId)))
		.get();
	const allowance = { used: await usedToday(db, subjectHash, day), limit: COMMENT_SEARCH_VIDEO_ALLOWANCE };
	return { allowed: claimed !== undefined, allowance };
}

/** Gives back a claim for a video YouTube said doesn't exist, so a mistyped link doesn't use up a slot. */
export async function releaseVideo(db: Db, requester: FinderRequester, videoId: string, nowMs: number): Promise<void> {
	await db
		.delete(publicToolVideoUses)
		.where(
			and(
				eq(publicToolVideoUses.scope, SCOPE),
				eq(publicToolVideoUses.subjectHash, visitorHash(requester.clientAddress)),
				eq(publicToolVideoUses.day, pacificDay(nowMs)),
				eq(publicToolVideoUses.videoId, videoId)
			)
		);
}
