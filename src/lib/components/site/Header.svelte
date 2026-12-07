<!-- The site header: the text wordmark on the left and the sign-up button on the right, nothing else. -->
<script lang="ts">
	import { MODERATY_LINKS } from '$lib/moderaty';
	import { SITE_NAME } from '$lib/site';
</script>

<header class="nav">
	<div class="nav-inner">
		<a href="/" class="wordmark">{SITE_NAME}</a>
		<a href={MODERATY_LINKS.signUp} class="btn-press cta">Sign up</a>
	</div>
</header>

<style>
	.nav {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 50;
		border-bottom: 1px solid var(--line);
		background: rgb(11 11 20 / 0.85);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}
	.nav-inner {
		max-width: 1152px;
		margin: 0 auto;
		padding: 0 24px;
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}
	.wordmark {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-family: var(--font-mono);
		font-size: 14px;
		font-weight: 600;
		letter-spacing: 0.01em;
		color: var(--paper);
		text-decoration: none;
	}
	.cta {
		flex-shrink: 0;
		white-space: nowrap;
		border-radius: var(--radius-sm);
		background: var(--ban);
		color: var(--ink);
		font-size: 14px;
		font-weight: 600;
		padding: 10px 18px;
		text-decoration: none;
	}
</style>
