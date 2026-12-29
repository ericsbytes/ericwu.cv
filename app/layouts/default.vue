<template>
	<div class="page">
		<div class="left">
			<main><slot /></main>
			<SiteFooter />
		</div>
		<div class="pattern" />
	</div>
</template>

<style scoped>
	.page {
		display: grid;
		/* Beyond 960px of content, give the remaining width to the pattern. */
		--inner-width: calc(100vw - 64px);
		--pattern-width: max(
			var(--inner-width) - 1056px,
			clamp(var(--inner-width) * 0.3, var(--inner-width) - 816px, 560px)
		);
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

	.pattern {
		/* Each repeat contains two tiles in each direction. */
		--tiles: 3;
		background: url('/images/pattern.svg') 0 0 / calc(200% / var(--tiles)) auto;
	}

	@media (width > 960px) {
		.pattern {
			position: fixed;
			inset: 32px auto 32px calc(100vw - 32px - var(--pattern-width));
			width: var(--pattern-width);
		}
	}

	@media (min-width: 1780px) {
		.pattern {
			--tiles: 4;
		}
	}

	@media (min-width: 2020px) {
		.pattern {
			--tiles: 6;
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
			aspect-ratio: 6 / 1;
			background-size: calc(100% / 3) auto;
		}
	}

	@media (max-width: 480px) {
		.left {
			padding: 32px 20px;
		}
	}
</style>
