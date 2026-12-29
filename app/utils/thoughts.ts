export interface ThoughtSummary {
	_id: string;
	title: string;
	subtitle: string;
	publishedAt: string;
	slug: string;
}

export const thoughtSummaryFields =
	'_id, title, subtitle, publishedAt, "slug": slug.current';

// Pinned to one time zone so the server and the browser agree on the day.
const dateFormat = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'long',
	day: 'numeric',
	timeZone: 'America/New_York',
});

export const formatDate = (date: string) => dateFormat.format(new Date(date));
