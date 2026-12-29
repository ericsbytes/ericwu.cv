<template>
	<NuxtLink :to="`/thoughts/${thought.slug}`" class="row">
		<span class="work">
			<span class="title highlight">{{ thought.title }}</span>
			<span v-if="thought.subtitle">{{ thought.subtitle }}</span>
		</span>
		<time :datetime="thought.publishedAt">
			{{ formatDate(thought.publishedAt) }}
		</time>
	</NuxtLink>
</template>

<script setup lang="ts">
	defineProps<{ thought: ThoughtSummary }>();
</script>

<style scoped>
	.row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		overflow-wrap: anywhere;
	}

	.work {
		display: flex;
		align-items: baseline;
		gap: 12px;
	}

	.title {
		font-family: var(--font-display);
		font-weight: 700;
		font-variation-settings: 'opsz' 14;
	}

	time {
		flex-shrink: 0;
	}

	@container (max-width: 639px) {
		.work {
			flex-direction: column;
			gap: 4px;
		}
	}

	@container (max-width: 510px) {
		.row {
			flex-direction: column;
			gap: 4px;
		}
	}
</style>
