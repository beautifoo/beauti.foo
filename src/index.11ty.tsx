import { Hero } from './_components/Hero'
import { page } from './_components/Layout'
import links from './_data/links'
import { type WoodcutName, woodcutClass } from './lib/woodcut'

interface Pair {
	readonly id: string
	readonly woodcut: WoodcutName
	readonly heading: string
	readonly text: string
}

/** The pictures alternate sides, starting on the left. */
const pairs = [
	{
		id: 'open-source',
		woodcut: 'concord',
		heading: 'Open source',
		text: 'Take it apart, learn from it, build on it.',
	},
	{
		id: 'care',
		woodcut: 'vulcan',
		heading: 'Made with care',
		text: 'I build each tool for real work, and fix it when it breaks.',
	},
	{
		id: 'ideas',
		woodcut: 'minerva',
		heading: 'Ideas welcome',
		text: 'Spotted a bug or want something new? Tell me on GitHub.',
	},
] as const satisfies readonly Pair[]

interface StarProps {
	readonly offset: number
}

/**
 * IM Fell DW Pica's italic asterisk, a six-arm star, lowered to the middle of the letters.
 * It has its own <text>: WebKit carries a dy into the textPaths after it, which moved the later phrases inward.
 */
const Star = ({ offset }: StarProps) => (
	<text>
		<textPath href='#ring-path' startOffset={offset} textAnchor='middle'>
			<tspan className='star' dy='0.45em'>
				*
			</tspan>
		</textPath>
	</text>
)

/** The ring reads "READ IT * FORK IT * CHANGE IT *" inside an orbit of thin rules, around a coin that shows Aurora on its back. */
const Seal = () => (
	<div className='orbit-wrap' aria-hidden='true'>
		<svg className='orbit' viewBox='0 0 100 100' aria-hidden='true'>
			<circle cx='50' cy='50' r='30' vectorEffect='non-scaling-stroke' />
			<circle cx='50' cy='50' r='38' vectorEffect='non-scaling-stroke' />
			<circle cx='50' cy='50' r='46' vectorEffect='non-scaling-stroke' />
			<circle cx='50' cy='50' r='49' vectorEffect='non-scaling-stroke' />
			<path
				d='M50 50H99M50 50L84.65 84.65M50 50V99M50 50L15.35 84.65M50 50H1M50 50L15.35 15.35M50 50V1M50 50L84.65 15.35'
				vectorEffect='non-scaling-stroke'
			/>
			<ellipse
				cx='50'
				cy='50'
				rx='49'
				ry='18'
				transform='rotate(25 50 50)'
				vectorEffect='non-scaling-stroke'
			/>
		</svg>
		<div className='seal'>
			<svg className='ring' viewBox='0 0 176 176' aria-hidden='true'>
				<path
					id='ring-path'
					d='M88 157A69 69 0 1 1 88 19A69 69 0 1 1 88 157'
					stroke='none'
				/>
				<circle cx='88' cy='88' r='87' strokeWidth='2' />
				<circle cx='88' cy='88' r='61.9' strokeWidth='1' />
				{/* each phrase and each star at its own measured offset: with one stretched line, Safari drew a star on the R */}
				<text>
					<textPath
						href='#ring-path'
						startOffset={51}
						textAnchor='middle'
						textLength={102.1}
						lengthAdjust='spacing'
					>
						READ IT
					</textPath>
					<textPath
						href='#ring-path'
						startOffset={183.6}
						textAnchor='middle'
						textLength={102}
						lengthAdjust='spacing'
					>
						FORK IT
					</textPath>
					<textPath
						href='#ring-path'
						startOffset={335.1}
						textAnchor='middle'
						textLength={139.5}
						lengthAdjust='spacing'
					>
						CHANGE IT
					</textPath>
				</text>
				<Star offset={117.2} />
				<Star offset={250} />
				<Star offset={420.1} />
			</svg>
			<div className='coin'>
				<div className='coin-turn'>
					<div className='coin-flip'>
						<div className='face front'>
							<span>b</span>
							<span>f</span>
						</div>
						<div className={`face back ${woodcutClass('medallion-aurora')}`} />
					</div>
				</div>
			</div>
		</div>
	</div>
)

export const render = () =>
	page({
		title: 'beautifoo',
		children: (
			<main>
				<Hero
					woodcut='temple-of-letters'
					lead='Small tools for coding, theming and writing.'
					link={{ href: links.github, label: 'GitHub' }}
				/>
				{/* the woodcut class is on the band, so the line can keep clear of Aurora's box */}
				<div className={`band ${woodcutClass('aurora-band')}`}>
					<div className='band-art' aria-hidden='true' />
					<div className='wrap'>
						<p>Made for my own work, shared for yours.</p>
					</div>
				</div>
				<div className='wrap mission'>
					{pairs.map(({ id, woodcut, heading, text }) => (
						<section key={id} className='pair' aria-labelledby={id}>
							<div className='pic drift' aria-hidden='true'>
								<div className={`pic-art ${woodcutClass(woodcut)}`} />
							</div>
							<div>
								<h2 id={id}>{heading}</h2>
								<p>{text}</p>
							</div>
						</section>
					))}
				</div>
				<Seal />
			</main>
		),
	})
