<template>
	<div class="page">
		<div class="left">
			<main><slot /></main>
			<SiteFooter />
		</div>
		<PatternGrid class="pattern" />
	</div>
</template>

<style scoped>
	.page {
		display: grid;
		/* Aim for the existing column proportions before fitting whole tiles. */
		--inner-width: calc(100vw - 64px);
		--ideal-width: max(
			var(--inner-width) - 1056px,
			clamp(var(--inner-width) * 0.3, var(--inner-width) - 816px, 560px)
		);
		--pattern-width: var(--ideal-width);
		grid-template-columns: minmax(0, 1fr) var(--pattern-width);
		gap: 32px;
		padding: 32px;
		/* Count the scrollbar as part of the outer margin. */
		padding-right: max(0px, 32px - (100vw - 100%));
	}

	.left {
		display: flex;
		flex-direction: column;
		min-height: calc(100vh - 64px);
		padding: 32px;
	}

	main {
		container-type: inline-size;
		flex: 1;
	}

	@media (width > 960px) {
		.pattern {
			position: fixed;
			inset: 32px auto 32px calc(100vw - 32px - var(--pattern-width));
			width: var(--pattern-width);
		}
	}

	@supports (width: round(1px, 1px)) {
		.page {
			--pattern-height: max(1px, 100vh - 64px);
			--ideal-tile: min(200px, var(--ideal-width) / 3);
			/* tan(atan2(a, b)) divides two lengths into a unitless ratio. */
			--rows: max(1, round(nearest, tan(atan2(var(--pattern-height), var(--ideal-tile))), 1));
			--tile: calc(var(--pattern-height) / var(--rows));
			--columns: round(nearest, tan(atan2(var(--ideal-width), var(--tile))), 1);
			--pattern-width: calc(var(--tile) * var(--columns));
		}
	}

	@media (max-width: 960px) {
		.page {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: 1fr auto;
			gap: 0;
			min-height: 100vh;
			padding: 0;
		}

		.left {
			min-height: 0;
			padding: 40px 32px;
			width: min(100%, 784px);
			margin-inline: auto;
		}

		/* One row of tiles, as a closing band. */
		.pattern {
			--columns: 6;
			position: relative;
			aspect-ratio: var(--columns) / 1;
		}
	}

	/* Fewer tiles on narrow screens keeps each one large enough to tap. */
	@media (max-width: 720px) {
		.pattern {
			--columns: 4;
		}
	}

	@media (max-width: 480px) {
		.left {
			padding: 32px 20px;
		}

		.pattern {
			--columns: 3;
		}
	}
</style>
