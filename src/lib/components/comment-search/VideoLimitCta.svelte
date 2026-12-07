<!-- Takes the link box's place once the day's videos are used up. Server-rendered, so it works without JavaScript. -->
<script lang="ts">
	import { VIDEO_LIMIT_COPY } from '$lib/tools/youtube-comment-search-content';
</script>

<section class="limit-cta" aria-labelledby="video-limit-title">
	<h2 id="video-limit-title">{VIDEO_LIMIT_COPY.title}</h2>
	<p>{VIDEO_LIMIT_COPY.body}</p>
	<a class="btn" href={VIDEO_LIMIT_COPY.signUp.href}>{VIDEO_LIMIT_COPY.signUp.label}</a>
</section>

<style>
	.limit-cta {
		width: 100%;
		padding: 24px;
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		text-align: center;
	}
	h2 {
		margin: 0 0 8px;
		font-size: 22px;
		line-height: 1.25;
	}
	p {
		margin: 0 0 16px;
		color: var(--text-2);
	}
	p:last-child {
		margin-bottom: 0;
	}
</style>
