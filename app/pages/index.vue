<template>
	<div class="home">
		<PageHeader />

		<FaceSection class="bio">
			<template #face>•ᴗ•</template>
			<h1>Hi! I’m <strong>Eric</strong>.</h1>
			<p>
				I’m currently a junior at
				<a href="https://brown.edu" target="_blank" class="highlight"
					>Brown University</a
				>
				studying Computer Science and Philosophy.
			</p>
			<p>
				At any given point, I’m probably thinking about multi-agent
				systems, reinforcement learning, collective behaviors, decision
				theory, puzzles of rationality, or ethics.
			</p>
			<p>
				You might also catch me brewing tea, playing (or making) video
				games, or doing UI/UX designing.
			</p>
		</FaceSection>

		<FaceSection v-if="latestThought">
			<template #face
				>ʕ • <span class="nose">ᴥ</span> •ʔっ</template
			>
			<h2>Just had a thought...</h2>
			<ThoughtRow :thought="latestThought" class="latest" />
		</FaceSection>

		<FaceSection v-if="statsfmUserId">
			<template #face>๑﹏๑‶</template>
			<h2>
				<a
					href="https://stats.fm/user/lights"
					target="_blank"
					class="highlight"
					>I listen to a lot of albums...</a
				>
			</h2>
			<div
				v-if="albums?.length || status === 'pending' || status === 'idle'"
				class="albums"
			>
				<AlbumStrip v-if="albums?.length" :albums="albums" />
			</div>
		</FaceSection>
	</div>
</template>

<script setup lang="ts">
	const description =
		"Eric Wu's personal website. Computer scientist, philosopher, designer, and tea enthusiast.";
	useSiteSeo(() => ({
		title: '•ᴗ•',
		description,
		shareTitle: 'Eric Wu',
	}));

	const { data: latestThought } = await useSanityQuery<ThoughtSummary>(
		`*[_type == "thought"] | order(publishedAt desc)[0]{${thoughtSummaryFields}}`,
	);

	interface TopAlbums {
		items: { album: { id: number; name: string; image: string } }[];
	}

	const { statsfmUserId, statsfmRange } = useRuntimeConfig().public;
	const { data: albums, status } = useFetch(
		`https://api.stats.fm/api/v1/users/${statsfmUserId}/top/albums`,
		{
			query: { range: statsfmRange },
			server: false,
			transform: ({ items }: TopAlbums) =>
				items
					.map(({ album }) => album)
					.filter(album => album.image)
					.slice(0, 10)
					.map(album => ({ ...album, image: coverThumbnail(album.image) })),
		},
	);
</script>

<style scoped>
	.home {
		display: flex;
		flex-direction: column;
		gap: 32px;
	}

	.bio {
		font-weight: 500;
	}

	.bio h1 {
		margin-top: 16px;
	}

	.bio strong {
		font-family: var(--font-display);
		font-weight: 800;
		font-variation-settings: 'opsz' 14;
	}

	.bio p + p,
	.bio h1 + p {
		margin-top: 1em;
	}

	.bio a {
		color: var(--clay);
		font-weight: 700;
	}

	.nose {
		font-size: 12px;
	}

	h2 {
		margin-top: 8px;
		color: var(--blue);
		font-weight: 500;
		line-height: 32px;
	}

	.latest {
		margin-top: 8px;
	}

	.albums {
		max-width: clamp(480px, 75%, 600px);
		margin-top: 12px;
		min-height: 82px;
	}
</style>
