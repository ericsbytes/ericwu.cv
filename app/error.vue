<template>
	<div class="page">
		<div class="content">
			<PageHeader compact />
			<main>
				<p class="face" aria-hidden="true">( ˶°ㅁ°) !!</p>
				<h1>{{ error.status }}</h1>
				<p class="message">
					<template v-if="isMissing">
						<span>There’s nothing to be found here!</span>
						<span>Did you lose your way?</span>
					</template>
					<template v-else>
						<span>Something went wrong on my end!</span>
						<span>Try again in a bit?</span>
					</template>
				</p>
				<NuxtLink to="/" class="home">
					<img src="/images/back.svg" alt="" width="24" height="24" >
					<span class="highlight">Return to Home</span>
				</NuxtLink>
			</main>
			<div class="links">
				<nav class="pages" aria-label="Pages">
					<NuxtLink v-for="page in pages" :key="page" :to="page">
						<span class="highlight">{{ page }}</span>
					</NuxtLink>
				</nav>
				<SiteFooter class="contact" />
			</div>
		</div>
		<PatternGrid class="pattern" />
	</div>
</template>

<script setup lang="ts">
	import type { NuxtError } from '#app';

	const { error } = defineProps<{ error: NuxtError }>();

	const pages = ['/cv', '/thoughts', '/projects'];
	const isMissing = computed(() => error.status === 404);

	useHead({
		title: () => isMissing.value ? 'Page not found' : 'Something went wrong',
	});
</script>

<style scoped>
	.page {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		padding: 32px;
	}

	.content {
		display: flex;
		flex: 1;
		flex-direction: column;
		/* With the page's own 32px, this matches the space above the wordmark. */
		padding: 32px 32px 64px;
	}

	main {
		display: flex;
		flex: 1;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 16px;
		padding-block: 48px;
		text-align: center;
	}

	.face,
	.message {
		font-size: clamp(20px, 5.6vw, 32px);
		line-height: 1.28;
	}

	.face {
		color: var(--clay);
		font-weight: 500;
		white-space: pre;
		-webkit-user-select: none;
		user-select: none;
	}

	h1 {
		color: var(--blue);
		font-family: var(--font-display);
		font-size: 36px;
		font-weight: 700;
		font-variation-settings: 'opsz' 14;
		line-height: 1.2;
	}

	.message span {
		display: block;
		text-wrap: balance;
	}

	.home {
		display: flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		margin-block: -10px;
		color: var(--clay);
	}

	.links {
		--link-height: 32px;
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		/* Measure the gap below from the 26px line of text, not its taller row. */
		margin-bottom: calc((26px - var(--link-height)) / 2);
	}

	.pages {
		display: flex;
		flex-direction: column;
		color: var(--blue);
		font-family: var(--font-display);
		font-weight: 700;
		font-variation-settings: 'opsz' 14;
	}

	.pages a {
		display: flex;
		align-items: center;
		min-height: var(--link-height);
	}

	.contact {
		margin-top: 0;
	}

	.contact :deep(a) {
		justify-content: flex-end;
	}

	@media (width > 960px) {
		.pattern {
			--columns: 8;
			position: relative;
			aspect-ratio: var(--columns) / 1;
		}

		/* Add whole tiles on wide screens instead of growing them. */
		@supports (width: round(1px, 1px)) {
			.pattern {
				/* tan(atan2(a, b)) divides two lengths into a unitless ratio. */
				--columns: round(nearest, tan(atan2(100vw - 64px, 167px)), 1);
			}
		}
	}

	@media (pointer: coarse) {
		.links {
			--link-height: 44px;
		}
	}

	@media (max-width: 960px) {
		.page {
			padding: 0;
		}

		.content {
			padding: 40px 32px;
		}
	}

	@media (max-width: 480px) {
		.content {
			padding: 32px 20px;
		}
	}
</style>
