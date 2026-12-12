import { parseProjects } from '../lib/project'

/** The projects on the projects page. Copy comes from each repo's published README. */
export default parseProjects([
	{
		id: 'angerona',
		repo: 'public',
		description:
			"A pre-push hook for git. Before a push, it checks that nothing in it names you: your emails (when the repo is public), your home path, your login name or your machine's name.",
		install: [],
		god: {
			name: 'Angerona',
			caption: 'Imagine della Dea Angerona',
			page: 335,
			width: 1328,
			height: 967,
		},
	},
	{
		id: 'camena',
		repo: 'private',
		description:
			'Renders 4K Chinese lyric videos from a song and its LRC lyrics.',
		install: [],
		god: {
			name: 'The nine Muses',
			caption: 'Imagine delle noue Muse',
			page: 48,
			width: 1316,
			height: 930,
		},
	},
	{
		id: 'jsonresume-theme-quill',
		repo: 'public',
		description:
			'A quiet, typographic theme for JSON Resume. It renders to the screen in light or dark, and to an A4 PDF.',
		install: [
			{ kind: 'command', lines: ['npm install jsonresume-theme-quill'] },
		],
		god: {
			name: 'Mercury & Minerva',
			caption: 'Imagini di Mercurio, & di Minerua',
			page: 318,
			width: 900,
			height: 1260,
		},
	},
	{
		id: 'marp-theme-aurora',
		repo: 'public',
		description:
			'A theme for Marp, the Markdown slide tool. Title slides look like a dawn sky, dark slides like the night, and the text contrast is measured, not guessed.',
		install: [
			{
				label:
					'With the Marp for VS Code extension, add this URL to `markdown.marp.themes`. Then set `theme: aurora` in your deck:',
				kind: 'url',
				lines: [
					'https://raw.githubusercontent.com/beautifoo/marp-theme-aurora/refs/heads/main/marp-aurora-theme.css',
				],
			},
		],
		god: {
			name: 'Aurora',
			caption: "Imagine dell'Aurora",
			page: 89,
			width: 1355,
			height: 956,
		},
	},
	{
		id: 'pomodoro',
		repo: 'public',
		description:
			'A break reminder for the Claude Code and Pi coding agents. After 25 minutes without a break, you get an alert, and the agent gets a note so it can sum up the session.',
		install: [
			{
				label: 'Claude Code',
				kind: 'command',
				lines: [
					'claude plugin install pomodoro --marketplace beautifoo/pomodoro',
				],
			},
			{
				label: 'Pi',
				kind: 'command',
				lines: ['pi install npm:@beautifoo/pi-pomodoro'],
			},
		],
		god: {
			name: 'The Hours',
			caption: 'Imagini delle Hore dette anco da alcuni Gratie',
			page: 493,
			width: 930,
			height: 1282,
		},
	},
	{
		id: 'quell',
		repo: 'public',
		description:
			"A Chrome extension that flags text that's likely AI-written on X, Reddit and YouTube.",
		install: [],
		god: {
			name: 'Nemesis',
			caption: 'Imagine della dea Nemesi',
			page: 409,
			width: 944,
			height: 1376,
		},
	},
	{
		id: 'skills',
		repo: 'public',
		description:
			'A small set of agent skills for Claude Code and other coding agents.',
		install: [
			{
				kind: 'command',
				lines: [
					'claude plugin marketplace add beautifoo/skills',
					'claude plugin install genius-skills@genius-skills',
				],
			},
		],
		god: {
			name: 'Genius',
			caption: 'Imagini del Genio buono & cattiuo',
			page: 398,
			width: 1325,
			height: 964,
		},
	},
])
