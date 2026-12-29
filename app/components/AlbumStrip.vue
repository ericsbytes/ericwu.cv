<template>
	<div class="strip">
		<ul class="track">
			<li v-for="album in albums" :key="album.id">
				<img :src="album.image" :alt="album.name" decoding="async" >
			</li>
			<li
				v-for="album in albums"
				:key="`loop-${album.id}`"
				aria-hidden="true"
			>
				<img :src="album.image" alt="" decoding="async" >
			</li>
		</ul>
	</div>
</template>

<script setup lang="ts">
	defineProps<{
		albums: { id: number; name: string; image: string }[];
	}>();
</script>

<style scoped>
	.strip {
		overflow: hidden;
		mask-image: linear-gradient(90deg, black 90%, transparent);
	}

	.track {
		display: flex;
		width: max-content;
		animation: drift 40s linear infinite;
	}

	.strip:hover .track {
		animation-play-state: paused;
	}

	/* Spacing lives on the item so half the track is exactly one loop. */
	li {
		flex-shrink: 0;
		padding-right: 6px;
	}

	img {
		width: 82px;
		height: 82px;
		background: var(--fog);
		filter: grayscale(1);
		object-fit: cover;
		transition: filter 0.35s cubic-bezier(0.16, 1, 0.3, 1);
	}

	li:hover img {
		filter: none;
	}

	@media (hover: none), (prefers-reduced-motion: reduce) {
		.strip {
			overflow-x: auto;
			mask-image: none;
			scroll-snap-type: x proximity;
		}

		.track {
			animation: none;
		}

		li {
			scroll-snap-align: start;
		}

		li[aria-hidden] {
			display: none;
		}
	}

	@keyframes drift {
		to {
			transform: translateX(-50%);
		}
	}
</style>
