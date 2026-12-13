import { page } from './_components/Layout'
import { Wordmark } from './_components/Wordmark'
import { woodcuts } from './lib/woodcut'

// Cloudflare serves this file for any path with no file, at any depth
export const data = { permalink: '/404.html' }

export const render = () =>
	page({
		title: 'Page not found – beautifoo',
		children: (
			<main>
				<section className='hero rise' aria-labelledby='lost'>
					<div
						className={`god ${woodcuts.saturn.className}`}
						aria-hidden='true'
					/>
					<div className='wrap hero-text'>
						<h1 className='lost' id='lost'>
							Page not found
						</h1>
						<Wordmark />
						<p className='lead'>Nothing lives at this address.</p>
						<p className='actions'>
							<a className='cta' href='/projects/'>
								See the projects
							</a>{' '}
							<a href='/'>Go home</a>
						</p>
					</div>
				</section>
			</main>
		),
	})
