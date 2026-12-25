import { page } from './_components/Layout'
import { Wordmark } from './_components/Wordmark'

const mail = 'privacy@beauti.foo'
const Mail = () => <a href={`mailto:${mail}`}>{mail}</a>

export const render = () =>
	page({
		title: 'Privacy – beautifoo',
		children: (
			<main className='wrap'>
				<header className='page-title'>
					<Wordmark />
					<h1>Privacy</h1>
				</header>
				<article className='prose'>
					<p className='summary'>
						In short: this site sets no cookies of its own and does not track
						you. Cloudflare hosts the site. The site loads nothing from other
						domains. Only a Cloudflare security check does. The check page loads
						scripts from challenges.cloudflare.com and can set cookies (see{' '}
						<a href='#cookies'>Cookies</a>).
					</p>

					<h2>Who runs this site</h2>
					<p>
						Lorenzo Pieri, Switzerland. Write to <Mail />.
					</p>

					<h2>What I process</h2>
					<p>
						When you load a page, your browser sends a request. For each
						request, Cloudflare processes:
					</p>
					<ul>
						<li>your IP address</li>
						<li>the date and time</li>
						<li>the address of the page and the method</li>
						<li>your browser&apos;s user agent and other request headers</li>
						<li>the referrer (the page that linked here)</li>
						<li>the status of the answer</li>
					</ul>
					<p>
						The site has no forms, no accounts, no analytics tool and no
						tracking.
					</p>
					<p>
						If you write to <Mail />, I get your email address, your message and
						its headers.
					</p>

					<h2>Why</h2>
					<p>
						I process this data to deliver the pages, and to keep the site
						secure and available. Cloudflare protects the site against attacks
						(DDoS protection) and runs security checks. I also use the request
						data to find and fix errors (Worker logs). I use your mail only to
						answer you.
					</p>
					<p>
						If the GDPR applies to you, the legal basis is my legitimate
						interest (GDPR Art. 6(1)(f)).
					</p>

					<h2>Who gets the data</h2>
					<p>
						Cloudflare, Inc. (USA) hosts and delivers the site and keeps it
						secure. It processes the request data for me. For its own security
						and network data, Cloudflare is a controller itself. See{' '}
						<a href='https://www.cloudflare.com/privacypolicy/'>
							Cloudflare&apos;s privacy policy
						</a>
						.
					</p>
					<p>
						Cloudflare also shares insights about this site with search and AI
						services. The insights help those services find the pages and see
						when the pages change. The insights are metadata, such as page
						addresses without the query string, request counts, counts by
						country and by type of device, and a short hash of page content.
						Cloudflare shares no page content, and its list of what it shares
						has no IP addresses. For each page, it leaves out the counts by
						country and device when the requests came from fewer than 50 IP
						addresses. See{' '}
						<a href='https://developers.cloudflare.com/agent-readiness/features/page-insights/'>
							Cloudflare&apos;s page about these insights
						</a>
						.
					</p>
					<p>
						iCloud Mail hosts the mail to <Mail />. Apple Distribution
						International Limited (Ireland) controls personal data about people
						in the EEA, the United Kingdom and Switzerland. So Apple gets your
						mail as an independent recipient, not on my behalf. See{' '}
						<a href='https://www.apple.com/legal/privacy/en-ww/'>
							Apple&apos;s privacy policy
						</a>
						.
					</p>
					<p>
						Apple encrypts iCloud Mail in transit and on its servers, but not
						end to end. Your mail reaches Apple encrypted only if your mail
						provider uses TLS.
					</p>

					<h2>Transfers to other countries</h2>
					<p>
						Cloudflare serves the site from its network around the world. So the
						request data can go to the USA, the EEA and other countries in
						Cloudflare&apos;s network. The safeguards are the EU-US Data Privacy
						Framework (Decision (EU) 2023/1795) and the Swiss-US Data Privacy
						Framework (Data Protection Ordinance, Annex 1). If Cloudflare&apos;s
						certification under these frameworks lapses, the standard
						contractual clauses in{' '}
						<a href='https://www.cloudflare.com/cloudflare-customer-dpa/'>
							Cloudflare&apos;s data processing addendum
						</a>{' '}
						apply.
					</p>
					<p>
						Apple says that it generally stores personal data with Apple Inc. in
						the USA. It also says that Apple companies and service providers
						around the world can receive or access it. Its policy says that
						standard contractual clauses govern transfers from the EEA, the
						United Kingdom and Switzerland.
					</p>

					<h2>How long I keep it</h2>
					<ul>
						<li>Worker logs: up to 7 days.</li>
						<li>
							Sampled request records and security events in the Cloudflare
							dashboard: 31 days.
						</li>
						<li>
							Mail: I delete your mail and my replies when I have handled your
							request, at the latest 90 days after your mail arrives. Then I
							empty the Trash, because iCloud keeps deleted mail there for 30
							days.
						</li>
						<li>
							Cloudflare&apos;s and Apple&apos;s own data: as their privacy
							policies say.
						</li>
					</ul>

					<h2>Your rights</h2>
					<p>
						You can ask me for access to your data, and for its correction,
						erasure or restriction. Write to <Mail />.
					</p>
					<p>You can also object to the processing of your data.</p>

					<h2>Complaints</h2>
					<p>
						You can complain to the Swiss Federal Data Protection and
						Information Commissioner (
						<a href='https://www.edoeb.admin.ch/en/submitting-a-complaint'>
							FDPIC
						</a>
						). If the GDPR applies to you, you can also complain to the{' '}
						<a href='https://www.edpb.europa.eu/about-edpb/our-members_en'>
							data protection authority
						</a>{' '}
						of your country.
					</p>

					<h2 id='cookies'>Cookies</h2>
					<p>
						This site sets no cookies of its own, and it stores nothing in your
						browser.
					</p>
					<p>During a security check, Cloudflare can set these cookies:</p>
					<ul>
						<li>
							<code>cf_clearance</code> shows that your browser passed the
							check, so the check does not run again. By default it lasts 30
							minutes.
						</li>
						<li>
							<code>cf_chl_rc_i</code>, <code>cf_chl_rc_ni</code> and{' '}
							<code>cf_chl_rc_m</code> help Cloudflare find problems with the
							check in browsers.
						</li>
					</ul>
					<p>
						The check page also runs Cloudflare scripts in your browser. They
						load from challenges.cloudflare.com. They read signals from your
						browser to tell people from bots.
					</p>
					<p>
						A check runs when Cloudflare sees a threat. It can also run for a
						browser with a missing or unusual user agent. You can refuse these
						cookies and scripts: block them in your browser. But a browser that
						blocks them cannot pass the check.
					</p>

					<h2>Fonts and files</h2>
					<p>
						The fonts, images and styles load from beauti.foo only. Links to
						GitHub and other sites load nothing until you click them.
					</p>

					<h2>Automated decisions</h2>
					<p>
						I make no automated decisions that have a legal effect or another
						serious effect on you. Your browser sends the request data by
						itself, and the page cannot load without it.
					</p>

					<h2>Changes</h2>
					<p>
						If I change this page in a way that matters, the site shows a notice
						about it for a while.
					</p>
					<p>
						Last updated: <time dateTime='2026-12-25'>25 December 2026</time>.
					</p>
				</article>
			</main>
		),
	})
