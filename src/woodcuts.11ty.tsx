import { woodcuts } from './lib/woodcut'

export const data = { permalink: '/styles/woodcuts.css' }

/** One class per woodcut, so the markup needs no style attribute. */
export const render = () =>
	Object.values(woodcuts)
		.map(
			({ className, url, width, height }) =>
				`.${className} { --art: url(${url}); --w: ${width}px; --ratio: ${width} / ${height}; }\n`,
		)
		.join('')
