import { Hero } from './_components/Hero'
import { page } from './_components/Layout'

export const render = () =>
	page({
		title: 'Page not found – beautifoo',
		children: (
			<main>
				<Hero
					woodcut='saturn'
					heading='Page not found'
					lead='Nothing lives at this address.'
					link={{ href: '/', label: 'Go home' }}
				/>
			</main>
		),
	})
