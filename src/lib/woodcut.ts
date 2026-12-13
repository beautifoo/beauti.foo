import { basename, join, relative } from 'node:path'
import angerona from '../../public/art/angerona.png' with { type: 'file' }
import camena from '../../public/art/camena.png' with { type: 'file' }
import iris from '../../public/art/iris.png' with { type: 'file' }
import jsonresumeThemeQuill from '../../public/art/jsonresume-theme-quill.png' with {
	type: 'file',
}
import marpThemeAurora from '../../public/art/marp-theme-aurora.png' with {
	type: 'file',
}
import pomodoro from '../../public/art/pomodoro.png' with { type: 'file' }
import quell from '../../public/art/quell.png' with { type: 'file' }
import skills from '../../public/art/skills.png' with { type: 'file' }

/** One woodcut: what the generated stylesheet and the markup need. */
export interface Woodcut {
	/** The class that sets --art, --w and --ratio for this woodcut. */
	readonly className: string
	readonly url: string
	/** The file's size in px. */
	readonly width: number
	readonly height: number
}

const publicDir = join(import.meta.dir, '../../public')

const load = async (path: string): Promise<Woodcut> => {
	const { width, height } = await new Bun.Image(path).metadata()
	return {
		className: `woodcut-${basename(path, '.png')}`,
		url: `/${relative(publicDir, path)}`,
		width,
		height,
	}
}

/** Every woodcut on the site, by name. The build reads each size from its file. */
export const woodcuts = {
	angerona: await load(angerona),
	camena: await load(camena),
	iris: await load(iris),
	'jsonresume-theme-quill': await load(jsonresumeThemeQuill),
	'marp-theme-aurora': await load(marpThemeAurora),
	pomodoro: await load(pomodoro),
	quell: await load(quell),
	skills: await load(skills),
}

export type WoodcutName = keyof typeof woodcuts

export const isWoodcutName = (name: unknown): name is WoodcutName =>
	typeof name === 'string' && Object.hasOwn(woodcuts, name)
