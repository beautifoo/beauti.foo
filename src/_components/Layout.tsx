import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import links from '../_data/links'
import { Footer } from './Footer'

interface LayoutProps {
	readonly title: string
	readonly children: ReactNode
}

const Layout = ({ title, children }: LayoutProps) => (
	<html lang='en'>
		<head>
			<meta charSet='utf-8' />
			<meta name='viewport' content='width=device-width, initial-scale=1' />
			<title>{title}</title>
			<link rel='icon' href='/favicon.png' sizes='32x32' />
			<link rel='icon' href='/favicon.svg' type='image/svg+xml' />
			<meta property='og:title' content={title} />
			<meta property='og:image' content='https://beauti.foo/share.png' />
			<meta name='twitter:card' content='summary_large_image' />
			<link
				rel='preload'
				href='/fonts/courier-prime-latin-400-normal.woff2'
				as='font'
				type='font/woff2'
				crossOrigin=''
			/>
			<link
				rel='preload'
				href='/fonts/im-fell-dw-pica-latin-400-italic.woff2'
				as='font'
				type='font/woff2'
				crossOrigin=''
			/>
			<link rel='stylesheet' href='/styles/tokens.css' />
			<link rel='stylesheet' href='/styles/site.css' />
			<link rel='stylesheet' href='/styles/woodcuts.css' />
		</head>
		<body>
			<nav className='wrap topbar' aria-label='Site'>
				<ul>
					<li>
						<a href='/projects/'>Projects</a>
					</li>
					<li>
						<a href={links.github}>GitHub</a>
					</li>
					{links.liberapay != null && (
						<li>
							<a href={links.liberapay}>Support</a>
						</li>
					)}
				</ul>
			</nav>
			{children}
			<Footer />
		</body>
	</html>
)

/** Renders one whole page. React's renderer emits no doctype, so it goes in front. */
export const page = (props: LayoutProps) =>
	`<!doctype html>${renderToStaticMarkup(<Layout {...props} />)}`
