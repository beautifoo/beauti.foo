import { EventEmitter, once } from 'node:events'
import { watch } from 'node:fs'

const {
	outputs: [reload],
} = await Bun.build({ entrypoints: ['src/reload.ts'] })

let built: Promise<number>

/**
 * Only this server adds the script: the site itself has none.
 * It is async, because a tab that waits for its stylesheets first can miss a build.
 */
const withReload = async (page: Bun.BunFile, status = 200) =>
	new Response(`${await page.text()}<script async src="/reload.js"></script>`, {
		status,
		headers: { 'content-type': page.type },
	})

const server = Bun.serve({
	// not localhost: that name has two addresses, and Bun takes one even if another server has the other
	hostname: '127.0.0.1',
	routes: { '/reload.js': new Response(reload) },
	fetch: async (request, server) => {
		if (server.upgrade(request)) return
		await built
		const { pathname } = new URL(request.url)
		const page = Bun.file(`_site${pathname}/index.html`)
		if (await page.exists()) return withReload(page)
		const file = Bun.file(`_site${pathname}`)
		if (await file.exists()) return new Response(file)
		return withReload(Bun.file('_site/404.html'), 404)
	},
	websocket: {
		open: (tab) => tab.subscribe('builds'),
		message: () => {},
	},
})
console.log(server.url.href)

const edits = new EventEmitter()
for (const folder of ['src', 'public']) {
	watch(folder, { recursive: true }, () => edits.emit('edit'))
}

while (true) {
	// listen before the build, so an edit during the build starts the next one
	const edit = once(edits, 'edit')
	// a new process each time, because Bun keeps the modules that it has loaded
	built = Bun.spawn(['bun', 'run', 'build'], {
		stdout: 'inherit',
		// a page with an endless loop must not block the next build
		timeout: 10_000,
	}).exited
	await built
	server.publish('builds', 'done')
	await edit
}
