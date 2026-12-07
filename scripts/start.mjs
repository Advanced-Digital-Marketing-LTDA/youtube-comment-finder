// Container entry point: applies the migrations in ./drizzle to DATABASE_URL, then starts the SvelteKit server.
// The SQLite file lives on a mounted volume that only exists at run time, so migrations run here, not in the build.
// Any failure exits non-zero before the server listens, so Coolify marks the deploy as failed.
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { migrate } from 'drizzle-orm/libsql/migrator';

const url = process.env.DATABASE_URL;
if (!url) {
	console.error('[start] DATABASE_URL is required (e.g. file:/data/ycf.db)');
	process.exit(1);
}

try {
	const client = createClient({ url });
	await migrate(drizzle(client), { migrationsFolder: new URL('../drizzle', import.meta.url).pathname });
	const { rows } = await client.execute('SELECT count(*) AS applied FROM __drizzle_migrations');
	console.log(`[start] database ready, ${rows[0].applied} migrations applied`);
	client.close();
} catch (error) {
	console.error('[start] migration failed:', error);
	process.exit(1);
}

await import('../build/index.js');
