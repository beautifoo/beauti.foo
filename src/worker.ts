const day = 24 * 60 * 60 * 1000

/** RFC 9116. Expires stays about 11 months ahead, so the file stays valid when nobody pushes for a year. */
const securityTxt = () =>
	[
		'Contact: https://github.com/beautifoo/.github/blob/main/SECURITY.md',
		`Expires: ${new Date(Date.now() + 335 * day).toISOString()}`,
		'',
	].join('\n')

export default {
	fetch: async (request, env) =>
		new URL(request.url).pathname === '/.well-known/security.txt'
			? new Response(securityTxt(), {
					headers: { 'content-type': 'text/plain; charset=utf-8' },
				})
			: env.ASSETS.fetch(request),
} satisfies ExportedHandler<Env>
