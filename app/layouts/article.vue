<template>
	<div class="page">
		<main><slot /></main>
		<SiteFooter class="article-footer" />
	</div>
</template>

<style scoped>
	.page {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		--page-inset: 64px;
		padding: var(--page-inset);
	}

	main {
		flex: 1;
	}

	@media (width > 1200px) {
		.article-footer {
			position: fixed;
			left: 64px;
			bottom: min(64px, 8vh);
			margin-top: 0;
		}
	}

	@media (max-width: 960px) {
		.page {
			--page-inset: 32px;
			padding: 40px var(--page-inset);
		}
	}

	@media (max-width: 480px) {
		.page {
			--page-inset: 20px;
			padding: 32px var(--page-inset);
		}
	}
</style>
