import { $ } from 'bun'
import { render as notFound } from './404.11ty'
import { render as home } from './index.11ty'
import { woodcutRules } from './lib/woodcut'
import { render as privacy } from './privacy.11ty'
import { render as projects } from './projects.11ty'

const fontsource = 'node_modules/@fontsource'

// not cp from node:fs: in Bun it clones big files on macOS, and dev.ts sees a clone as an edit of the source
await $`mkdir -p _site/fonts`
await $`cp -R public/. _site`
await $`cp -R src/styles/. _site/styles`
await $`cp ${fontsource}/courier-prime/files/courier-prime-latin-{400-normal,400-italic,700-normal}.woff2 _site/fonts`
await $`cp ${fontsource}/im-fell-dw-pica/files/im-fell-dw-pica-latin-400-italic.woff2 _site/fonts`
await $`cp ${fontsource}/im-fell-english-sc/files/im-fell-english-sc-latin-400-normal.woff2 _site/fonts`
await $`cp ${fontsource}/courier-prime/LICENSE _site/fonts/LICENSE-courier-prime.txt`
await $`cp ${fontsource}/im-fell-dw-pica/LICENSE _site/fonts/LICENSE-im-fell-dw-pica.txt`
await $`cp ${fontsource}/im-fell-english-sc/LICENSE _site/fonts/LICENSE-im-fell-english-sc.txt`

await Bun.write('_site/index.html', home())
await Bun.write('_site/projects/index.html', projects())
await Bun.write('_site/privacy/index.html', privacy())
// Cloudflare serves this file for any path with no file, at any depth
await Bun.write('_site/404.html', notFound())
await Bun.write('_site/styles/woodcuts.css', await woodcutRules())
