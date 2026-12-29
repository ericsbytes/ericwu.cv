interface PagePreview {
	title: string;
	description: string;
	shareTitle?: string;
	cover?: string | null;
	article?: boolean;
}

export function useSiteSeo(getPage: () => PagePreview) {
	const page = computed(getPage);
	const route = useRoute();
	const origin = 'https://ericwu.cv';
	const url = computed(() => origin + route.path);
	const title = computed(() => page.value.shareTitle ?? `${page.value.title} | Eric Wu`);
	const description = computed(() => page.value.description);
	const image = computed(() => page.value.cover
		? `${page.value.cover}?w=1200&h=630&fit=crop&fm=jpg`
		: `${origin}/images/share.png?v=2`,
	);

	useHead(() => ({
		link: [{ rel: 'canonical', href: url.value }],
	}));
	useSeoMeta({
		title: () => page.value.title,
		description,
		ogSiteName: 'Eric Wu',
		ogType: () => page.value.article ? 'article' : 'website',
		ogUrl: url,
		ogTitle: title,
		ogDescription: description,
		ogImage: image,
		ogImageWidth: 1200,
		ogImageHeight: 630,
		twitterCard: 'summary_large_image',
		twitterTitle: title,
		twitterDescription: description,
		twitterImage: image,
	});
}
