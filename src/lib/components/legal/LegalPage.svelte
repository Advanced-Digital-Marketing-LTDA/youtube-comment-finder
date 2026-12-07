<!-- Shared frame for the legal pages: head metadata and the LegalDoc shell around the page's content component. -->
<script lang="ts">
	import type { Component } from 'svelte';
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import LegalDoc from './LegalDoc.svelte';
	import { LEGAL_EFFECTIVE_DATE, LEGAL_KICKER, LEGAL_VERSION, type LegalPageMeta } from '$lib/legal';

	let { page, origin, content: Content }: { page: LegalPageMeta; origin: string; content: Component } = $props();
</script>

<PageMeta title={page.title} description={page.description} path={page.path} {origin} />

<LegalDoc kicker={LEGAL_KICKER} title={page.title} version={LEGAL_VERSION} effectiveDate={LEGAL_EFFECTIVE_DATE} toc={page.toc}>
	<Content />
</LegalDoc>
