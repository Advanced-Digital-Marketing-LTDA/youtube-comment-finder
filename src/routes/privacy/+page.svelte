<script lang="ts">
	import LegalPage from '$lib/components/legal/LegalPage.svelte';
	import Privacy from '$lib/components/legal/Privacy.svelte';
	import { PRIVACY_PAGE } from '$lib/legal';

	let { data } = $props();
</script>

<LegalPage page={PRIVACY_PAGE} origin={data.siteOrigin} content={Privacy} />
