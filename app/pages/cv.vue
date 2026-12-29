<template>
	<div class="content">
		<PageHeader title="CV" />
		<FaceSection>
			<template #face>(っº - ºς)</template>
			<p class="intro">
				A comprehensive curriculum vitae detailing my professional and
				academic experience.
			</p>
		</FaceSection>

		<a href="/Eric_Wu_cv.pdf" download class="download highlight">
			<img src="/images/download.svg" alt="" width="24" height="24" >
			Download as PDF
		</a>

		<EntrySection
			v-for="section in sections"
			:key="section.title"
			:title="section.title"
		>
			<div v-for="entry in section.entries" :key="entry.title">
				<div class="entry">
					<h3>{{ entry.title }}</h3>
					<p class="date">{{ entry.date }}</p>
				</div>
				<EntryDetails
					:details="entry.details.map(text => ({ text }))"
					:class="{ degree: section.title === 'Education' }"
				/>
			</div>
		</EntrySection>
	</div>
</template>

<script setup lang="ts">
	const sections = [
		{
			title: 'Education',
			entries: [
				{
					title: 'Brown University',
					date: 'expected 2028',
					details: ['Sc.B. in Computer Science and A.B. in Philosophy'],
				},
			],
		},
		{
			title: 'Research Experience',
			entries: [
				{
					title: 'Undergraduate Researcher, GIRAFFE Lab',
					date: '2026–Present',
					details: ['Brown University', 'adv. by Prof. Serena Booth'],
				},
				{
					title: 'Research Fellow',
					date: '2026–Present',
					details: [
						'USC Information Sciences Institute',
						'adv. by Prof. Luca Luceri',
						'supported by the NSF',
					],
				},
				{
					title: 'Undergraduate Research Assistant, ACT Lab',
					date: '2025',
					details: ['Brown University', 'adv. by Tabitha Oanda'],
				},
			],
		},
		{
			title: 'Professional Experience',
			entries: [
				{
					title: 'Software Engineering Intern, Digital Investment Technologies',
					date: '2024',
					details: ['Royal Bank of Canada'],
				},
				{
					title: 'Software Engineering Intern, Digital Document Handling',
					date: '2023',
					details: ['Royal Bank of Canada'],
				},
			],
		},
		{
			title: 'Teaching Experience',
			entries: [
				{
					title: 'Head Teaching Assistant, Logic for Systems',
					date: 'Spring 2027',
					details: [
						'Brown University',
						'Department of Computer Science',
					],
				},
				{
					title: 'Undergraduate Teaching Assistant, Computer Systems',
					date: 'Spring–Fall 2026',
					details: [
						'Brown University',
						'Department of Computer Science',
					],
				},
			],
		},
	];

	const description = 'My professional and academic experience.';
	useSeoMeta({
		title: 'CV',
		description,
		ogTitle: 'CV',
		ogDescription: description,
	});
</script>

<style scoped>
	.content {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 32px;
	}

	.intro {
		max-width: 720px;
		margin-top: 16px;
		color: var(--ink);
	}

	.download {
		display: flex;
		align-items: center;
		align-self: flex-start;
		gap: 8px;
		margin-inline: 0;
		/* The icon includes 4px of whitespace on its left edge. */
		padding: 12px 18px 12px 14px;
		border: 1px solid currentColor;
		border-radius: 10px;
		color: var(--clay);
		font-size: 18px;
		font-weight: 500;
		line-height: 24px;
	}

	.entry {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 24px;
		line-height: 32px;
	}

	h3 {
		color: var(--blue);
	}

	.date {
		flex-shrink: 0;
		color: var(--gray);
		font-size: 17px;
	}


	.degree {
		font-style: italic;
	}

	@container (max-width: 540px) {
		.section > div + div {
			margin-top: 8px;
		}

		h3 {
			text-wrap: pretty;
		}

		.date {
			margin-block: 3px;
		}

		.entry {
			flex-direction: column;
			gap: 0;
			line-height: 1.4;
		}
	}
</style>
