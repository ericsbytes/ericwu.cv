<template>
	<div class="content">
		<PageHeader title="Projects" />
		<FaceSection>
			<template #face>(•ᴗ•)っ</template>
			<p class="intro">A few things I’ve built.</p>
		</FaceSection>

		<EntrySection
			v-for="project in projects"
			:key="project.title"
			:title="project.title"
		>
			<p class="summary">{{ project.summary }}</p>
			<EntryDetails :details="project.links" />
		</EntrySection>
	</div>
</template>

<script setup lang="ts">
	const projects = [
		{
			title: 'Cellular Automata Formal Methods Model Checker',
			summary:
				'A co-developed Forge model of 1D cellular automata that verifies rule properties like injectivity, monotonicity, and additivity. It generates counterexamples automatically and visualizes the traces, with verification procedures for Garden of Eden configurations and strong twin states.',
			links: [
				{
					text: 'GitHub',
					href: 'https://github.com/ericsbytes/cellular-automata',
				},
				{
					text: 'Presentation slides',
					href: 'https://docs.google.com/presentation/d/1VOfBaBeH1pWnulzcimd7OGDVvN-_88tZu2TLnIbqdmo/edit?usp=sharing',
				},
			],
		},
		{
			title: 'Ailurus',
			summary:
				'A web scraper that watches a popular fiction platform for new and updated webnovels. It checks every hour and sends alerts through Discord.',
			links: [
				{
					text: 'GitHub',
					href: 'https://github.com/ericsbytes/Ailurus',
				},
			],
		},
	];

	const description = 'Projects in computer science and more.';
	useSeoMeta({
		title: 'Projects',
		description,
		ogTitle: 'Projects',
		ogDescription: description,
	});
</script>

<style scoped>
	.content {
		display: flex;
		flex-direction: column;
		gap: 32px;
	}

	.intro {
		margin-top: 16px;
		color: var(--ink);
	}

	.summary {
		max-width: 720px;
		line-height: 1.45;
		color: var(--ink);
	}
</style>
