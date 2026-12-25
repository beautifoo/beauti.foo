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
						In short: this site&apos;s own code sets no cookies and runs no
						scripts. Cloudflare hosts the site. Cloudflare sets cookies only
						during a security check, or when it shows an archived copy of a
						page. If you visit from outside the EEA, the United Kingdom and
						Switzerland, a Cloudflare script can count page views and measure
						how fast the pages load, without cookies. A few other Cloudflare
						scripts can also run. Chrome and other Chromium browsers can send
						Cloudflare reports about failed requests. There are no ads. You can
						refuse the cookies, scripts and reports (see{' '}
						<a href='#cookies'>Cookies and scripts</a>).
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
					<p>The site has no forms and no accounts.</p>
					<p>
						If you visit from outside the EEA, the United Kingdom and
						Switzerland, Cloudflare&apos;s Web Analytics can also collect data
						about your visit. It collects how fast the page loads, the page
						address, the referrer and a random ID for the page view. It also
						records your country, and your type of device, browser and operating
						system. Cloudflare drops your IP address at its nearest data center.
					</p>
					<p>
						In Chrome and other Chromium browsers, Network Error Logging can
						send Cloudflare a report when a request to the site fails. It can
						also report a small sample of requests that work. A report holds the
						address of the request, the referrer, the method and the status of
						the answer. It also holds the protocol, the type of error, how long
						the request took and the IP address of Cloudflare&apos;s server.
						Cloudflare finds your network, country and city area from your IP
						address, and then drops the address.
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
					<p>I use these Cloudflare features:</p>
					<ul>
						<li>
							AI Labyrinth, to slow down AI crawlers that do not obey the rules.
						</li>
						<li>
							The AI crawler policy, to block crawlers that collect the pages to
							train AI.
						</li>
						<li>
							Web Analytics, to see how many people visit each page and how fast
							the pages load.
						</li>
						<li>
							Network Error Logging, to find network problems on the way to the
							site.
						</li>
						<li>Speed Brain and Rocket Loader, to load the pages faster.</li>
						<li>
							Email Address Obfuscation, to hide email addresses from spam bots.
						</li>
						<li>
							Always Online, to show an archived copy of a page when Cloudflare
							cannot reach the site.
						</li>
						<li>Crawler Hints, to tell search engines when a page changes.</li>
					</ul>
					<p>
						If the GDPR applies to you, the legal basis is my legitimate
						interest (GDPR Art. 6(1)(f)).
					</p>

					<h2>Who gets the data</h2>
					<p>
						Cloudflare, Inc. (USA) hosts and delivers the site, keeps it secure
						and runs the Cloudflare features above. It processes the data for
						me. For its own security and network data, Cloudflare is a
						controller itself. It also uses data about crawlers that follow AI
						Labyrinth&apos;s hidden links to protect its other customers. See{' '}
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
						Crawler Hints can send the addresses of pages that likely changed,
						without the query string, to IndexNow. IndexNow passes them to the
						search engines that take part in it. Always Online sends the name of
						the site and the addresses of its most visited pages to the Internet
						Archive. The Internet Archive&apos;s crawler then copies these
						pages, and the copies are public. None of them gets data about you.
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
						data can go to the USA, the EEA and other countries in{' '}
						<a href='https://www.cloudflare.com/network/'>
							Cloudflare&apos;s network
						</a>
						. For the USA, the safeguards are the EU-US Data Privacy Framework
						(Decision (EU) 2023/1795) and the Swiss-US Data Privacy Framework
						(Data Protection Ordinance, Annex 1). For other countries without
						adequate data protection, and if Cloudflare&apos;s certification
						under these frameworks lapses, the standard contractual clauses in{' '}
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
							Web Analytics: Cloudflare keeps all of the data for 7 days. Then
							it keeps a sample of about 10%, or more for a site with little
							traffic. Its dashboard shows the last 6 months.
						</li>
						<li>
							Mail: I delete your mail and my replies when I have handled your
							request, at the latest 90 days after your mail arrives. Then I
							empty the Trash, because iCloud keeps deleted mail there for 30
							days.
						</li>
						<li>
							Cookies and the setting for error reports: see{' '}
							<a href='#cookies'>Cookies and scripts</a>.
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
					<p>
						You can refuse Cloudflare&apos;s cookies, scripts and reports. See{' '}
						<a href='#cookies'>Cookies and scripts</a>.
					</p>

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

					<h2 id='cookies'>Cookies and scripts</h2>
					<p>
						This site&apos;s own code stores nothing in your browser and runs no
						scripts. Cloudflare can set these cookies:
					</p>
					<ul>
						<li>
							<code>cf_clearance</code> shows that your browser passed a
							security check. While it lasts, the check does not run again. By
							default it lasts 30 minutes.
						</li>
						<li>
							<code>cf_chl_rc_i</code>, <code>cf_chl_rc_ni</code> and{' '}
							<code>cf_chl_rc_m</code> help Cloudflare find problems with a
							check in browsers. Cloudflare does not say how long they last.
						</li>
						<li>
							<code>cf_ob_info</code> and <code>cf_use_ob</code> hold data about
							a failed request, so that Cloudflare can show an archived copy of
							the page (Always Online). They last 30 seconds.
						</li>
					</ul>
					<p>
						Chrome and other Chromium browsers can also store a setting from
						Cloudflare. It tells them to send error reports to
						a.nel.cloudflare.com (Network Error Logging). It is not a cookie,
						and the pages cannot read it. It lasts 7 days after your last visit.
					</p>
					<p>Cloudflare&apos;s features can run these scripts:</p>
					<ul>
						<li>
							Web Analytics, from static.cloudflareinsights.com, only if you
							visit from outside the EEA, the United Kingdom and Switzerland. It
							sets no cookies, and it sends its data to beauti.foo.
						</li>
						<li>
							Rocket Loader, from beauti.foo or ajax.cloudflare.com. It makes
							the other scripts wait until the page shows.
						</li>
						<li>
							Email Address Obfuscation, from beauti.foo, on pages that show an
							email address, such as this page. Cloudflare hides the address,
							and the script shows it again. Without JavaScript, you see
							&quot;[email&#160;protected]&quot; instead of the address.
						</li>
						<li>
							During a security check, the check page runs scripts from
							beauti.foo and challenges.cloudflare.com. They read signals from
							your browser to tell people from bots.
						</li>
					</ul>
					<p>
						A check runs when Cloudflare sees a threat. It can also run for a
						browser with a missing or unusual user agent.
					</p>
					<p>
						You can refuse these cookies, scripts and reports. Block cookies and
						JavaScript for beauti.foo in your browser, or block the Cloudflare
						domains above with a content blocker. But a browser that blocks the
						cookies and scripts of a check cannot pass the check.
					</p>
					<p>
						Chrome and other Chromium browsers send no error reports for a site
						whose cookies you block. Firefox and Safari send no error reports at
						all.
					</p>

					<h2>Fonts and files</h2>
					<p>
						The fonts, images and styles load from beauti.foo only. Links to
						GitHub and other sites load nothing until you click them.
					</p>
					<p>
						In Chrome and other Chromium browsers, a page of this site can start
						to load when you press on its link, before you release it. Speed
						Brain does this to make the page open faster. You can turn this off
						with the Preload pages setting in Chrome. Some content blockers,
						such as uBlock Origin, also turn it off.
					</p>

					<h2>Automated decisions</h2>
					<p>
						I make no automated decisions that have a legal effect or another
						serious effect on you. Your browser sends the request data by
						itself, and the page cannot load without it.
					</p>
					<p>
						Cloudflare&apos;s security checks can challenge or block a visit
						automatically. If Cloudflare blocks you, write to <Mail />.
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
