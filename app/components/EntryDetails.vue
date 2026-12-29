<template>
	<ul class="details">
		<li v-for="detail in details" :key="detail.text">
			<a
				v-if="detail.href"
				:href="detail.href"
				target="_blank"
				class="highlight"
				>{{ detail.text }}</a
			>
			<template v-else>{{ detail.text }}</template>
		</li>
	</ul>
</template>

<script setup lang="ts">
	defineProps<{ details: { text: string; href?: string }[] }>();
</script>

<style scoped>
	/* Every item carries a separator; clipping the left edge hides the one
	   that starts each line, however the items wrap. */
	.details {
		display: flex;
		flex-wrap: wrap;
		margin-left: -13px;
		clip-path: inset(-6px -6px -6px 1px);
		color: var(--ink);
		font-size: 16px;
		line-height: 32px;
	}

	li {
		display: flex;
		align-items: center;
		padding-right: 12px;
	}

	li::before {
		content: '';
		height: 16px;
		margin-right: 12px;
		border-left: 1px solid var(--gray);
	}

	a {
		color: var(--clay);
		line-height: 1.5;
	}

	@container (max-width: 540px) {
		.details {
			line-height: 24px;
		}
	}
</style>
