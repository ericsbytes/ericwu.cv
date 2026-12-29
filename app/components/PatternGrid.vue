<template>
	<!-- A decorative toy, so it stays out of the tab order and screen readers. -->
	<div ref="grid" class="grid" aria-hidden="true">
		<div
			v-for="cell in cells"
			:key="cell.key"
			class="cell"
			:style="{ '--column': cell.column, '--row': cell.row }"
			@click="turns[cell.key] = (turns[cell.key] ?? 0) + 1"
		>
			<div
				class="tile"
				:style="{
					backgroundPosition: `${(cell.column % 2) * 100}% ${(cell.row % 2) * 100}%`,
					rotate: `${(turns[cell.key] ?? 0) * 90}deg`,
				}"
			/>
		</div>
	</div>
</template>

<script setup lang="ts">
	const grid = useTemplateRef<HTMLElement>('grid');
	const columns = ref(1);
	const rows = ref(1);
	/* Shared, so the band on small screens looks the same on every page. */
	const turns = useState<Record<string, number>>('pattern-turns', () => ({}));

	const cells = computed(() =>
		Array.from({ length: columns.value * rows.value }, (_, index) => {
			const column = index % columns.value;
			const row = Math.floor(index / columns.value);
			return { key: `${column},${row}`, column, row };
		}),
	);

	/* CSS decides the cell size, so count how many of the first cell fit. */
	function countCells() {
		const area = grid.value!.getBoundingClientRect();
		const size = grid.value!.firstElementChild!.getBoundingClientRect().width;
		columns.value = Math.round(area.width / size);
		/* Ignore a sliver of a row caused by subpixel rounding. */
		rows.value = Math.ceil(area.height / size - 0.02);
	}

	/* The larger desktop grids differ between layouts, so each starts fresh. */
	onBeforeMount(() => {
		if (window.matchMedia('(width > 960px)').matches) turns.value = {};
	});

	let observer: ResizeObserver;
	onMounted(() => {
		observer = new ResizeObserver(countCells);
		observer.observe(grid.value!);
	});
	onBeforeUnmount(() => observer.disconnect());
</script>

<style scoped>
	.grid {
		container-type: inline-size;
		overflow: hidden;
		/* The untouched pattern, shown until the cells are counted. */
		background: url('/images/pattern.svg') 0 0;
		background-size: calc(200% / var(--columns, 3)) auto;
	}

	.cell {
		--size: calc(100cqw / var(--columns, 3));
		position: absolute;
		left: calc(var(--column) * var(--size));
		top: calc(var(--row) * var(--size));
		width: var(--size);
		aspect-ratio: 1;
		/* Clipping keeps a turning tile's corners off its neighbours. */
		overflow: hidden;
		background: var(--pattern-ground);
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
	}

	.tile {
		height: 100%;
		background-image: url('/images/pattern.svg');
		background-size: 200%;
		transition: rotate 0.45s cubic-bezier(0.16, 1, 0.3, 1);
	}

	/* On small screens the grid is one row of tiles, as a closing band. */
	@media (max-width: 960px) {
		.grid {
			--columns: 6;
			position: relative;
			aspect-ratio: var(--columns) / 1;
		}
	}

	/* Fewer tiles on narrow screens keeps each one large enough to tap. */
	@media (max-width: 720px) {
		.grid {
			--columns: 4;
		}
	}

	@media (max-width: 480px) {
		.grid {
			--columns: 3;
		}
	}
</style>
