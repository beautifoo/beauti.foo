import 'react'

declare module 'react' {
	// lets a style prop set custom properties, such as --w and --art
	interface CSSProperties {
		[property: `--${string}`]: string
	}
}
