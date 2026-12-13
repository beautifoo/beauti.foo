import { basename, join, relative } from 'node:path'
import angerona from '../../public/art/angerona.png' with { type: 'file' }
import auroraBand from '../../public/art/aurora-band.png' with { type: 'file' }
import camena from '../../public/art/camena.png' with { type: 'file' }
import concord from '../../public/art/concord.png' with { type: 'file' }
import jsonresumeThemeQuill from '../../public/art/jsonresume-theme-quill.png' with {
	type: 'file',
}
import marpThemeAurora from '../../public/art/marp-theme-aurora.png' with {
	type: 'file',
}
import medallionAurora from '../../public/art/medallion-aurora.png' with {
	type: 'file',
}
import minerva from '../../public/art/minerva.png' with { type: 'file' }
import pomodoro from '../../public/art/pomodoro.png' with { type: 'file' }
import quell from '../../public/art/quell.png' with { type: 'file' }
import saturn from '../../public/art/saturn.png' with { type: 'file' }
import skills from '../../public/art/skills.png' with { type: 'file' }
import templeOfLetters from '../../public/art/temple-of-letters.png' with {
	type: 'file',
}
import vulcan from '../../public/art/vulcan.png' with { type: 'file' }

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
	'aurora-band': await load(auroraBand),
	camena: await load(camena),
	concord: await load(concord),
	'jsonresume-theme-quill': await load(jsonresumeThemeQuill),
	'marp-theme-aurora': await load(marpThemeAurora),
	'medallion-aurora': await load(medallionAurora),
	minerva: await load(minerva),
	pomodoro: await load(pomodoro),
	quell: await load(quell),
	saturn: await load(saturn),
	skills: await load(skills),
	'temple-of-letters': await load(templeOfLetters),
	vulcan: await load(vulcan),
}

export type WoodcutName = keyof typeof woodcuts

export const isWoodcutName = (name: unknown): name is WoodcutName =>
	typeof name === 'string' && Object.hasOwn(woodcuts, name)
