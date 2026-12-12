import links from '../_data/links'

interface Profile {
	readonly label: string
	readonly url: string | null
	readonly rel?: 'me'
}

const profiles = [
	{ label: 'GitHub', url: links.github },
	{ label: 'Mastodon', url: links.mastodon, rel: 'me' },
	{ label: 'Bluesky (@beauti.foo)', url: links.bluesky },
	{ label: 'X', url: links.x },
] satisfies readonly Profile[]

export const Footer = () => (
	<footer className='wrap'>
		<div className='columns'>
			<section aria-labelledby='f-profiles'>
				<h2 id='f-profiles'>Profiles</h2>
				<ul>
					{profiles.flatMap(({ label, url, rel }) =>
						url == null
							? []
							: [
									<li key={label}>
										<a href={url} rel={rel}>
											{label}
										</a>
									</li>,
								],
					)}
				</ul>
			</section>
			{links.liberapay != null && (
				<section aria-labelledby='f-support'>
					<h2 id='f-support'>Support</h2>
					<ul>
						<li>
							<a href={links.liberapay}>Liberapay</a>
						</li>
					</ul>
				</section>
			)}
		</div>
		<div className='credits'>
			{/* the name starts with the visible "bf", so speech users can say it */}
			<a className='mark' href='/' aria-label='bf, beautifoo home'>
				<span>b</span>
				<span>f</span>
			</a>
			<div>
				<p>Copyright (c) 2026 Lorenzo Pieri.</p>
				<p>Legal notice: Lorenzo Pieri, github.com/beautifoo.</p>
				<p>
					<a href='/privacy/'>Privacy</a>
				</p>
				{/* the Colophon: the woodcut credit and the woodcut note */}
				<p>
					Woodcuts from Vincenzo Cartari,{' '}
					<i lang='it'>Le vere e nove imagini de gli dei delli antichi</i>,
					Padua: P. P. Tozzi, 1615. Biblioteca Nazionale Centrale di Roma copy,
					digitized by Google, via Internet Archive (bub_gb_Hoi_2urekcAC),
					Public Domain Mark 1.0. Each project gets a woodcut of a god from this
					book.
				</p>
			</div>
		</div>
	</footer>
)
