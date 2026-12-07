<script lang="ts">
	import LegalPage from '$lib/components/legal/LegalPage.svelte';
	import Terms from '$lib/components/legal/Terms.svelte';
	import { TERMS_PAGE } from '$lib/legal';

	let { data } = $props();
</script>

<LegalPage page={TERMS_PAGE} origin={data.siteOrigin} content={Terms} />
