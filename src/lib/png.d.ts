declare module '*.png' {
	/** The file's absolute path. Bun resolves the import when the module loads, so a missing file stops the build. */
	const path: string
	export default path
}
