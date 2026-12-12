import type { Project } from '../lib/project'

/** The god's woodcut in a frame, with the book's caption. It is decoration, so screen readers skip it. */
export const Plate = ({ id, god }: Pick<Project, 'id' | 'god'>) => (
	<figure className='plate' aria-hidden='true'>
		{/* a 1-bit mask shows at half its pixel width */}
		<div
			className='frame drift'
			style={{ '--w': `${Math.floor(god.width / 2)}px` }}
		>
			<span className='edge'>{god.name}</span>
			<div
				className='art'
				style={{
					'--art': `url(/art/${id}.png)`,
					aspectRatio: `${god.width} / ${god.height}`,
				}}
			/>
		</div>
		<figcaption>
			<i>{god.caption}</i>
			<span>Cartari, 1615, p. {god.page}</span>
		</figcaption>
	</figure>
)
