import * as v from 'valibot'
import { isWoodcutName, type WoodcutName } from './woodcut'

const Text = v.pipe(v.string(), v.trim(), v.nonEmpty())
const Count = v.pipe(v.number(), v.integer(), v.minValue(1))
const Command = v.pipe(
	Text,
	v.check(
		(line) => !line.startsWith('#'),
		'No # comment lines: zsh errors when they are pasted.',
	),
)

/** Shown above an install block. Text in backticks renders as code. */
const label = v.optional(Text)

/** One install block: commands that run in sequence, or one URL. Alternatives get one block each, with a label. */
const InstallSchema = v.variant('kind', [
	v.strictObject({
		label,
		kind: v.literal('command'),
		lines: v.pipe(v.array(Command), v.minLength(1)),
	}),
	v.strictObject({
		label,
		kind: v.literal('url'),
		lines: v.pipe(v.array(v.pipe(Text, v.url())), v.length(1)),
	}),
])

const ProjectSchema = v.strictObject({
	/** The repo name. It gives the anchor, the redirect and the woodcut, so it must name one. */
	id: v.pipe(
		v.custom<WoodcutName>(
			isWoodcutName,
			'Each project id must name a woodcut in src/lib/woodcut.ts.',
		),
		v.regex(/^[a-z0-9-]+$/),
	),
	/** A private repo gets no link. */
	repo: v.picklist(['public', 'private']),
	description: Text,
	/** No install block means "Not released yet". */
	install: v.pipe(
		v.array(InstallSchema),
		v.check(
			(blocks) =>
				blocks.length < 2 || blocks.every(({ label }) => label != null),
			'Alternatives need a label each.',
		),
	),
	/** The god whose woodcut decorates the project. */
	god: v.strictObject({
		name: Text,
		/** The book's Italian caption. */
		caption: Text,
		page: Count,
	}),
})

export type Project = v.InferOutput<typeof ProjectSchema>

/** Parses each entry on its own, so a bad entry stops the build with an error that names it. */
export const parseProjects = (entries: readonly unknown[]) => {
	const projects = entries.map((entry, index) => {
		const result = v.safeParse(ProjectSchema, entry)
		if (!result.success) {
			const id = v.is(v.object({ id: v.string() }), entry)
				? entry.id
				: `#${index + 1}`
			throw new Error(
				`Bad project ${id} in projects.ts:\n${v.summarize(result.issues)}`,
			)
		}
		return result.output
	})
	// the id is the anchor, so it must be unique
	const duplicate = projects.find(
		({ id }, index) => projects.findIndex((other) => other.id === id) !== index,
	)
	if (duplicate != null) {
		throw new Error(`Duplicate project ${duplicate.id} in projects.ts`)
	}
	return projects
}
