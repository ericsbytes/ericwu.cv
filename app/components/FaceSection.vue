<template>
	<section>
		<p class="face" aria-hidden="true"><slot name="face" /></p>
		<slot />
	</section>
</template>

<style scoped>
	.face {
		height: 26px;
		color: var(--clay);
		font-weight: 500;
		line-height: 26px;
		white-space: pre;
		-webkit-user-select: none;
		user-select: none;
	}
</style>
