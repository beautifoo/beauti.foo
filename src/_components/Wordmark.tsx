interface WordmarkProps {
	/** Only on the landing page: the wordmark is then its h1, with this id, and doesn't link to the page it is on. */
	readonly headingId?: string
}

/** "beauti" in IM Fell DW Pica italic and "foo" in Courier Prime. Elsewhere it links home, because the top bar has no home link. */
export const Wordmark = ({ headingId }: WordmarkProps) => {
	const letters = (
		<>
			<span>beauti</span>
			<span>foo</span>
		</>
	)
	return headingId == null ? (
		<p className='wordmark'>
			<a href='/'>{letters}</a>
		</p>
	) : (
		<h1 className='wordmark' id={headingId}>
			{letters}
		</h1>
	)
}
