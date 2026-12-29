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
		padding: 64px;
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
			padding: 40px 32px;
		}
	}

	@media (max-width: 480px) {
		.page {
			padding: 32px 20px;
		}
	}
</style>
