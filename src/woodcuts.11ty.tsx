import { woodcutRules } from './lib/woodcut'

export const data = { permalink: '/styles/woodcuts.css' }

/** One class per woodcut, so the markup needs no style attribute. */
export const render = woodcutRules
