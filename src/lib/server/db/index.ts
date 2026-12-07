import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import { env } from '$env/dynamic/private';
import * as schema from '$lib/server/db/schema';

export type Db = LibSQLDatabase<typeof schema>;

// Created on first use: SvelteKit's postbuild analysis imports every server module and the build has no runtime
// env, so a missing DATABASE_URL fails loudly at the first query instead of at build time.
let instance: Db | undefined;

function createDb(): Db {
	const url = env.DATABASE_URL;
	if (!url) throw new Error('DATABASE_URL is required (e.g. file:/data/ycf.db)');
	return drizzle(createClient({ url }), { schema });
}

export const db = new Proxy({} as Db, {
	get(_target, property) {
		if (!instance) instance = createDb();
		const value = Reflect.get(instance, property);
		return typeof value === 'function' ? value.bind(instance) : value;
	}
});
