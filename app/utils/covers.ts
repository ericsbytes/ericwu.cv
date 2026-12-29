// Covers show at 82px, so ask each image host for a size near 3x that.
export const coverThumbnail = (url: string) =>
	url
		// Apple Music puts the size in the file name.
		.replace(/\/\d+x\d+bb\./, '/246x246bb.')
		// Spotify marks the size in the ID: b273 is 640px, 1e02 is 300px.
		.replace('ab67616d0000b273', 'ab67616d00001e02');
