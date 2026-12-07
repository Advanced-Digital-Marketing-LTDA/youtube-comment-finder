<script lang="ts">
	import '../app.css';
	import SiteLayout from '$lib/components/site/SiteLayout.svelte';

	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	{#if data.umami}
		<script defer src={data.umami.scriptSrc} data-website-id={data.umami.websiteId}></script>
	{/if}
</svelte:head>

<SiteLayout>{@render children()}</SiteLayout>
