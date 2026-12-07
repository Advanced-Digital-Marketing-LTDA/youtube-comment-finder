<script lang="ts">
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import { ABOUT_PAGE } from '$lib/about';

	let { data } = $props();
</script>

<PageMeta title={ABOUT_PAGE.title} metaTitle={ABOUT_PAGE.metaTitle} description={ABOUT_PAGE.description} path={ABOUT_PAGE.path} origin={data.siteOrigin} />

<h1>{ABOUT_PAGE.title}</h1>
{#each ABOUT_PAGE.paragraphs as paragraph (paragraph)}<p>{paragraph}</p>{/each}
