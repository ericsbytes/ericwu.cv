<template>
	<footer class="footer">
		<nav class="contact" aria-label="Contact">
			<a href="https://linkedin.com/in/eric-h-wu" target="_blank">
				<span class="highlight">LinkedIn</span>
			</a>
			<a href="https://github.com/ericsbytes" target="_blank">
				<span class="highlight">GitHub</span>
			</a>
			<a href="mailto:eric@ericwu.cv">
				<span class="highlight">Email</span>
			</a>
		</nav>
	</footer>
</template>

<style scoped>
	.footer {
		display: flex;
		margin-top: clamp(48px, 7vh, 88px);
		color: var(--blue);
	}

	.contact {
		display: flex;
		flex-direction: column;
		font-weight: 700;
	}

	.footer a {
		display: flex;
		align-items: center;
		min-height: 32px;
	}

	@media (pointer: coarse) {
		.footer a {
			min-height: 44px;
		}
	}
</style>
