/** Profile and Support URLs. A link renders only when its URL is set. */
export default {
	github: 'https://github.com/beautifoo',
	mastodon: 'https://mastodon.social/@beautifoo',
	bluesky: 'https://bsky.app/profile/beauti.foo',
	x: null,
	liberapay: 'https://liberapay.com/beautifoo/',
} as const satisfies Record<string, string | null>
