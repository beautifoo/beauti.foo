import type UserConfig from '@awesome.me/buildawesome/UserConfig'

const fontsource = 'node_modules/@fontsource'
// the faces the site uses: Courier Prime 400, 400 italic and 700, IM Fell DW Pica italic, IM Fell English SC
const faces =
	'{courier-prime-latin-{400-normal,400-italic,700-normal},im-fell-dw-pica-latin-400-italic,im-fell-english-sc-latin-400-normal}'

export default (config: UserConfig) => {
	// Bun loads TSX itself, so the templates only need the 11ty.js engine
	config.addExtension('11ty.tsx', { key: '11ty.js' })
	config.addTemplateFormats('11ty.tsx')

	config.addPassthroughCopy({
		public: '/',
		'src/styles': 'styles',
		[`${fontsource}/*/files/${faces}.woff2`]: 'fonts',
		[`${fontsource}/courier-prime/LICENSE`]: 'fonts/LICENSE-courier-prime.txt',
		[`${fontsource}/im-fell-dw-pica/LICENSE`]:
			'fonts/LICENSE-im-fell-dw-pica.txt',
		[`${fontsource}/im-fell-english-sc/LICENSE`]:
			'fonts/LICENSE-im-fell-english-sc.txt',
	})
}
