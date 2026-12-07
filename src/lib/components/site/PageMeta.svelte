<!-- Title, description, canonical URL, social tags and JSON-LD for one page. The canonical comes from APP_URL. -->
<script lang="ts">
	import { jsonLd } from '$lib/json-ld';
	import { SITE_NAME } from '$lib/site';

	let { title, metaTitle, description, path, origin, schema: customSchema }: {
		title: string;
		// Shorter title for the tab, search results and social previews when the visible headline is longer.
		metaTitle?: string;
		description: string;
		path: string;
		origin: string;
		// Replaces the default WebPage block, for pages with their own JSON-LD.
		schema?: object;
	} = $props();

	let canonical = $derived(new URL(path, origin).href);
	let fullTitle = $derived(`${metaTitle ?? title} | ${SITE_NAME}`);
	let schema = $derived(
		customSchema ?? { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: canonical, inLanguage: 'en' }
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	{@html jsonLd(schema)}
</svelte:head>
