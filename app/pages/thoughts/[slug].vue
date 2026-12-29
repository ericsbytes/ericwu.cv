<template>
	<div class="thought">
		<div class="side">
			<PageHeader compact />
			<NuxtLink to="/thoughts" class="back">
				<img src="/images/back.svg" alt="" width="24" height="24" >
				<span class="highlight">Thoughts</span>
			</NuxtLink>
		</div>

		<article>
			<header class="heading">
				<h1>{{ thought.title }}</h1>
				<p class="subtitle">{{ thought.subtitle }}</p>
				<time :datetime="thought.publishedAt">
					{{ formatDate(thought.publishedAt) }}
				</time>
			</header>
			<img
				v-if="thought.image"
				:src="`${thought.image}?w=1640&auto=format`"
				alt=""
				class="cover"
			>
			<div class="body">
				<SanityContent :value="thought.body" />
			</div>
		</article>
	</div>
</template>

<script setup lang="ts">
	definePageMeta({ layout: 'article' });

	interface Thought extends ThoughtSummary {
		image: string | null;
		body: { _type: string }[];
	}

	const { slug } = useRoute().params;
	const { data } = await useSanityQuery<Thought>(
		`*[_type == "thought" && slug.current == $slug][0]{
			${thoughtSummaryFields},
			"image": image.asset->url,
			"body": coalesce(content, body)
		}`,
		{ slug },
	);

	if (!data.value) {
		throw createError({
			statusCode: 404,
			statusMessage: 'Thought not found',
			fatal: true,
		});
	}

	const thought = computed(() => data.value as Thought);

	useSeoMeta({
		title: () => thought.value.title,
		description: () => thought.value.subtitle,
		ogTitle: () => thought.value.title,
		ogDescription: () => thought.value.subtitle,
	});
</script>

<style scoped>
	.thought {
		display: grid;
		grid-template-columns:
			1fr minmax(0, 720px) 1fr;
		gap: 48px;
	}

	.side {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 24px;
	}

	.back {
		display: flex;
		align-items: center;
		gap: 8px;
		color: var(--clay);
	}

	.back img {
		/* The 20px icon is centered in a 24px SVG. */
		margin-inline: -2px;
	}

	.heading::after {
		content: '';
		display: block;
		width: 64px;
		margin: 22px 0 24px;
		border-top: 2px solid var(--fog);
	}

	h1 {
		font-family: var(--font-display);
		font-size: 32px;
		font-weight: 700;
		font-variation-settings: 'opsz' 14;
		line-height: 1.2;
	}

	.subtitle {
		margin: 8px 0;
		font-size: 24px;
	}

	time {
		display: block;
	}

	.cover {
		width: 100%;
		margin-bottom: 24px;
	}

	.body {
		overflow-wrap: anywhere;
		line-height: 1.55;
	}

	.body :deep(* + p),
	.body :deep(* + blockquote) {
		margin-top: 26px;
	}

	.body :deep(blockquote) {
		border-left: 2px solid var(--fog);
		padding-inline: clamp(16px, 3vw, 30px);
	}

	.body :deep(a) {
		color: var(--blue);
	}

	@media (width > 1200px) {
		.side {
			position: fixed;
			top: 64px;
			left: 64px;
		}

		article {
			grid-column: 2;
		}
	}

	@media (max-width: 1200px) {
		.thought {
			grid-template-columns: minmax(0, 1fr);
			gap: 32px;
		}

		article,
		.side {
			width: min(100%, 720px);
			margin-inline: auto;
		}

		.side {
			flex-direction: row;
			justify-content: space-between;
		}

		@media (width > 960px) {
			.side {
				width: 100%;
			}
		}
	}
</style>
