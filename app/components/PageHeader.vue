<template>
	<header class="header">
		<NuxtLink to="/" class="wordmark" aria-label="Eric Wu, home">
			<span aria-hidden="true">E5U</span>
		</NuxtLink>
		<h1 v-if="title" class="title">{{ title }}</h1>
		<nav v-if="!compact" class="pages" aria-label="Pages">
			<NuxtLink to="/cv"><span class="highlight">/cv</span></NuxtLink>
			<NuxtLink to="/thoughts">
				<span class="highlight">/thoughts</span>
			</NuxtLink>
			<NuxtLink to="/projects">
				<span class="highlight">/projects</span>
			</NuxtLink>
		</nav>
	</header>
</template>

<script setup lang="ts">
	defineProps<{ title?: string; compact?: boolean }>();
</script>

<style scoped>
	.header {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 24px;
		font-size: 32px;
		line-height: 1.2;
	}

	.wordmark,
	.title {
		text-box: trim-both cap alphabetic;
	}

	.wordmark {
		display: flex;
		align-items: center;
		min-height: 24px;
		color: var(--blue);
		font-family: 'GTL001', var(--font-display);
		-webkit-user-select: none;
		user-select: none;
	}

	.wordmark span {
		display: block;
		text-box: trim-both cap alphabetic;
	}

	.title {
		color: var(--ink);
		font-family: var(--font-display);
		font-weight: 800;
		font-variation-settings: 'opsz' 96;
		text-transform: uppercase;
	}

	.pages {
		display: flex;
		margin-left: auto;
		gap: 24px;
		color: var(--blue);
		font-size: 18px;
		font-family: var(--font-display);
		font-weight: 700;
		font-variation-settings: 'opsz' 14;
	}

	.pages a {
		display: flex;
		align-items: center;
		min-height: 44px;
		margin-block: -10px;
	}

	@container (max-width: 540px) {
		.header {
			column-gap: 12px;
		}

		.pages {
			gap: 16px;
			font-size: 16px;
		}

		.title {
			order: 1;
			flex-basis: 100%;
		}
	}
</style>
