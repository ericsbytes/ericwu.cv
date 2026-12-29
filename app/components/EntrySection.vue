<template>
	<section class="section">
		<h2>{{ title }}</h2>
		<slot />
	</section>
</template>

<script setup lang="ts">
	defineProps<{ title: string }>();
</script>

<style scoped>
	.section {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	h2 {
		padding-bottom: 11px;
		border-bottom: 1px solid var(--fog);
		font-family: var(--font-display);
		font-weight: 700;
		font-variation-settings: 'opsz' 14;
		line-height: 1.2;
	}
</style>
