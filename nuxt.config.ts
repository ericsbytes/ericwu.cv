// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	modules: ['@nuxt/eslint', '@nuxt/image', '@nuxtjs/sanity'],
	css: ['~/assets/css/main.css'],
	routeRules: {
		'/resume': { redirect: { to: '/cv', statusCode: 301 } },
	},
	runtimeConfig: {
		public: {
			statsfmUserId: process.env.STATSFM_USER_ID,
			statsfmRange: 'weeks',
			siteName: 'Eric Wu - Computer Scientist & Philosopher',
		},
	},
	sanity: {
		projectId: process.env.SANITY_PROJECT_ID,
		dataset: process.env.SANITY_DATASET,
		apiVersion: '2025-10-01',
		visualEditing: {
			token: process.env.SANITY_API_READ_TOKEN,
			studioUrl: process.env.SANITY_STUDIO_URL,
			stega: false, // optional
		},
	},
	app: {
		head: {
			titleTemplate: '%s | Eric Wu',
			link: [
				{ rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' },
				{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2', sizes: 'any' },
			],
			meta: [
				{
					name: 'application-name',
					content: process.env.SITE_NAME || 'Eric Wu',
				},
			],
		},
	},
});
