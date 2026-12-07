<!-- The site footer: the moderation-tool link and the three site pages, nothing else. -->
<script lang="ts">
	import { MODERATY_LINKS } from '$lib/moderaty';
	import { SITE_PAGES } from '$lib/site';
</script>

<footer class="footer">
	<nav class="footer-links" aria-label="Footer">
		<a href={MODERATY_LINKS.home} class="footer-link">YouTube Comment Moderation Tool</a>
		<a href={SITE_PAGES.terms.path} class="footer-link">{SITE_PAGES.terms.label}</a>
		<a href={SITE_PAGES.about.path} class="footer-link">{SITE_PAGES.about.label}</a>
		<a href={SITE_PAGES.privacy.path} class="footer-link">{SITE_PAGES.privacy.label}</a>
	</nav>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--line);
	}
	.footer-links {
		max-width: 1152px;
		margin: 0 auto;
		padding: 48px 24px;
		display: flex;
		flex-wrap: wrap;
		gap: 24px;
	}
	.footer-link {
		font-family: var(--font-mono);
		font-size: 12px;
		letter-spacing: 0.01em;
		color: var(--text-muted);
		text-decoration: none;
		transition: color 200ms ease;
	}
	.footer-link:hover {
		color: var(--paper);
	}
</style>
