import { Fragment } from 'react'
import { page } from './_components/Layout'
import { Plate } from './_components/Plate'
import { Wordmark } from './_components/Wordmark'
import links from './_data/links'
import type { Project } from './lib/project'

interface Data {
	readonly projects: readonly Project[]
}

/** Text in backticks renders as code. */
const withCode = (text: string) =>
	text
		.split('`')
		.map((part, index) => (index % 2 ? <code key={part}>{part}</code> : part))

/**
 * One command or URL. Each word is a nowrap span, because browsers also break after "-".
 * A <wbr> follows each "/" (not inside "//"), so long lines wrap only at spaces and slashes.
 * The copied text stays the exact command.
 */
interface LineProps {
	readonly line: string
}

const Line = ({ line }: LineProps) => (
	<code>
		{line.split(' ').map((word, index) => (
			// biome-ignore lint/suspicious/noArrayIndexKey: static markup; a word may repeat, and the order never changes
			<Fragment key={index}>
				{index > 0 && ' '}
				{word.split(/(?<=\/)(?!\/)/).map((piece, at) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: as above
					<Fragment key={at}>
						{at > 0 && <wbr />}
						<span>{piece}</span>
					</Fragment>
				))}
			</Fragment>
		))}
	</code>
)

const Install = ({ install }: Pick<Project, 'install'>) =>
	install.length === 0 ? (
		<p className='status'>Not released yet</p>
	) : (
		install.map(({ label, kind, lines }) => (
			<Fragment key={lines.join('\n')}>
				{label != null && <p className='label'>{withCode(label)}</p>}
				{/* biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users scroll the box when one word is wider than it */}
				<pre className={kind === 'url' ? 'url' : undefined} tabIndex={0}>
					{lines.map((line) => (
						<Line key={line} line={line} />
					))}
				</pre>
			</Fragment>
		))
	)

const Entry = ({ id, repo, description, install }: Project) => (
	<div className='entry'>
		<h2>
			{repo === 'public' ? <a href={`${links.github}/${id}`}>{id}</a> : id}
		</h2>
		<h3>Description</h3>
		<p>{description}</p>
		<h3>Install</h3>
		<Install install={install} />
	</div>
)

export const render = ({ projects }: Data) =>
	page({
		title: 'Projects – beautifoo',
		children: (
			<main className='wrap'>
				<header className='page-title'>
					<Wordmark />
					<h1>Every project, and how to install it.</h1>
				</header>
				<div className='plates'>
					{projects
						.toSorted((a, b) => a.id.localeCompare(b.id))
						.map((project) => (
							<article key={project.id} id={project.id} className='project'>
								<Plate id={project.id} god={project.god} />
								<Entry {...project} />
							</article>
						))}
				</div>
			</main>
		),
	})
