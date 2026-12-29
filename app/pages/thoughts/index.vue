<template>
	<div class="content">
		<PageHeader title="Thoughts" />
		<FaceSection>
			<template #face>( ರ_•́)</template>
			<p class="intro">
				As all philosophers do, I have a lot of thoughts. I’ve written
				some down below.
			</p>
		</FaceSection>
		<ul>
			<li v-for="thought in thoughts" :key="thought._id">
				<ThoughtRow :thought="thought" />
			</li>
		</ul>
	</div>
</template>

<script setup lang="ts">
	const { data: thoughts } = await useSanityQuery<ThoughtSummary[]>(
		`*[_type == "thought"] | order(publishedAt desc){${thoughtSummaryFields}}`,
	);

	const description = 'A collection of thoughts from a philosophy student.';
	useSeoMeta({
		title: 'Thoughts',
		description,
		ogTitle: 'Thoughts',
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
		max-width: 720px;
		margin-top: 16px;
		color: var(--ink);
		font-weight: 500;
	}

	li + li {
		margin-top: 12px;
		padding-top: 11px;
		border-top: 1px solid var(--fog);
	}
</style>
