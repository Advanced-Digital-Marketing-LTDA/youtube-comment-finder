import { defineEnvVars } from '@sveltejs/kit/env';

// SvelteKit 3 exposes through $env/dynamic/private only the names declared here. Each is optional: the schema
// returns the value unchanged, so an unset variable stays undefined and the code that reads it fails loudly.
const optional = { schema: (value: string | undefined) => value };

export const variables = defineEnvVars({
	APP_URL: optional,
	DATABASE_URL: optional,
	ENCRYPTION_KEY: optional,
	UMAMI_URL: optional,
	UMAMI_WEBSITE_ID: optional,
	YOUTUBE_API_KEY: optional
});
