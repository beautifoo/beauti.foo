import type { Project } from '../lib/project'
import { woodcuts } from '../lib/woodcut'

/** The god's woodcut in a frame, with the book's caption. It is decoration, so screen readers skip it. */
export const Plate = ({ id, god }: Pick<Project, 'id' | 'god'>) => (
	<figure className='plate' aria-hidden='true'>
		<div className={`frame drift ${woodcuts[id].className}`}>
			<span className='edge'>{god.name}</span>
			<div className='art' />
		</div>
		<figcaption>
			<i>{god.caption}</i>
			<span>Cartari, 1615, p. {god.page}</span>
		</figcaption>
	</figure>
)
