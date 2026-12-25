import { type WoodcutName, woodcuts } from '../lib/woodcut'
import { Wordmark } from './Wordmark'

interface HeroLink {
	readonly href: string
	readonly label: string
}

interface HeroProps {
	/** The woodcut printed in pastel behind the text, on the right. */
	readonly woodcut: WoodcutName
	/** The page's h1, above the wordmark. Without one, the wordmark is the h1 and has no link (the landing page). */
	readonly heading?: string
	readonly lead: string
	/** The link beside "See the projects". */
	readonly link: HeroLink
}

/** A page's first screen: the wordmark, one line and two links, over a woodcut. It rises into place on load. */
export const Hero = ({ woodcut, heading, lead, link }: HeroProps) => (
	<section className='hero rise' aria-labelledby='hero-heading'>
		<div className={`god ${woodcuts[woodcut].className}`} aria-hidden='true' />
		<div className='wrap hero-text'>
			{heading == null ? (
				<Wordmark headingId='hero-heading' />
			) : (
				<>
					<h1 className='hero-heading' id='hero-heading'>
						{heading}
					</h1>
					<Wordmark />
				</>
			)}
			<p className='lead'>{lead}</p>
			<p className='actions'>
				<a className='cta' href='/projects/'>
					See the projects
				</a>{' '}
				<a href={link.href}>{link.label}</a>
			</p>
		</div>
	</section>
)
