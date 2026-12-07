import { createClient, type Client } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { migrate } from 'drizzle-orm/libsql/migrator';
import { beforeAll, beforeEach, vi } from 'vitest';
import * as schema from './db/schema';
import type { Db } from './db';

/**
 * A fresh in-memory database with the real migrations, swapped in for `$lib/server/db` in the calling test file.
 * Tables are emptied before each test.
 */
const state = vi.hoisted(() => ({ current: null as { client: Client; db: Db } | null }));

vi.mock('$lib/server/db', () => ({
	db: new Proxy({}, {
		get(_target, property) {
			if (!state.current) throw new Error('setupTestDb() has not run');
			const value = Reflect.get(state.current.db, property);
			return typeof value === 'function' ? value.bind(state.current.db) : value;
		}
	})
}));

const TABLES = ['public_tool_rate_limits', 'public_tool_video_uses'] as const;

export function setupTestDb(): void {
	beforeAll(async () => {
		const client = createClient({ url: ':memory:' });
		const db = drizzle(client, { schema });
		await migrate(db, { migrationsFolder: 'drizzle' });
		state.current = { client, db };
	});
	beforeEach(async () => {
		for (const table of TABLES) await testDb().client.execute(`DELETE FROM ${table}`);
	});
}

export function testDb(): { client: Client; db: Db } {
	if (!state.current) throw new Error('setupTestDb() has not run');
	return state.current;
}
