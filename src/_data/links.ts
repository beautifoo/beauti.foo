/** Profile and Support URLs. A link renders only when its URL is set. */
export default {
	github: 'https://github.com/beautifoo',
	mastodon: null,
	bluesky: null,
	x: null,
	liberapay: 'https://liberapay.com/beautifoo/',
} as const satisfies Record<string, string | null>
