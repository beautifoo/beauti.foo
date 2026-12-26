import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

/** Every woodcut on the site. Each name is a PNG in public/art/. */
export const woodcutNames = [
	'angerona',
	'aurora-band',
	'camena',
	'concord',
	'jsonresume-theme-quill',
	'marp-theme-aurora',
	'medallion-aurora',
	'minerva',
	'pomodoro',
	'quell',
	'saturn',
	'skills',
	'temple-of-letters',
	'vulcan',
] as const satisfies readonly string[]

export type WoodcutName = (typeof woodcutNames)[number]

/** The class that sets --art, --w and --ratio for a woodcut. */
export const woodcutClass = (name: WoodcutName) => `woodcut-${name}`

const artDir = join(import.meta.dir, '../../public/art')

/** The text of /styles/woodcuts.css: one rule per woodcut, with the size read from its file. */
export const woodcutRules = async () => {
	// read the files here, not with a top-level await: that would make the build depend on the load order
	const files = woodcutNames.map((name) => `${name}.png`)
	// public/ is copied as it is, so a PNG with no name here would ship unused
	const unlisted = (await readdir(artDir)).filter(
		(file) => file.endsWith('.png') && !files.includes(file),
	)
	if (unlisted.length > 0) {
		throw new Error(
			`Every PNG in public/art/ needs its name in src/lib/woodcut.ts: ${unlisted.join(', ')}`,
		)
	}
	const rules = await Promise.all(
		woodcutNames.map(async (name) => {
			const { width, height } = await new Bun.Image(
				join(artDir, `${name}.png`),
			).metadata()
			return `.${woodcutClass(name)} { --art: url(/art/${name}.png); --w: ${width}px; --ratio: ${width} / ${height}; }\n`
		}),
	)
	return rules.join('')
}
