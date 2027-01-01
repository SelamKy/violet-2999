import esbuild from 'esbuild'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { pwa } from './pwa.mjs'

const watch = process.argv.includes('--watch')
const arg = (k, d) => process.argv.find(a => a.startsWith(k + '='))?.slice(k.length + 1) ?? d
const entry = arg('--entry', 'src/main.js')
const out = arg('--out', 'index.html')
const site = basename(out) === 'index.html' && resolve(dirname(out)) !== resolve('.')
const dist = { name: 'three-dist', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: resolve('node_modules/three/src/Three.js') })) } }
const emit = {
  name: 'emit',
  setup(b) {
    b.onEnd(async r => {
      if (r.errors.length) return
      const get = e => r.outputFiles.find(f => f.path.endsWith(e))?.text || ''
      const html = await readFile('src/template.html', 'utf8')
      const js = get('.js').replace(/<\/script/g, '<\\/script')
      const body = html.replace('/*CSS*/', () => get('.css')).replace('/*JS*/', () => js)
      const pics = r.outputFiles.filter(f => f.path.endsWith('.jpg')).map(f => ({ name: 'img/' + basename(f.path), data: f.contents }))
      if (pics.length) await mkdir(join(dirname(out), 'img'), { recursive: true })
      await Promise.all(pics.map(f => writeFile(join(dirname(out), f.name), f.data)))
      const head = site ? await pwa(body, dirname(out), pics.map(f => f.name)) : ''
      const page = body.replace(/<!--PWA-->\r?\n/, () => head && head + '\n')
      await writeFile(out, page)
      console.log(out, (page.length / 1024).toFixed(0) + ' KB')
    })
  }
}
const o = { entryPoints: [entry], bundle: true, minify: true, format: 'iife', target: 'es2022', outdir: 'out', publicPath: '.', assetNames: 'img/[name]-[hash]', write: false, define: { DEV: String(process.argv.includes('--dev')) }, legalComments: 'none', loader: { '.woff2': 'dataurl', '.jpg': site ? 'file' : 'dataurl', '.webp': 'dataurl', '.bin': 'binary' }, plugins: [dist, emit], logLevel: 'warning' }
if (watch) {
  const c = await esbuild.context(o)
  await c.watch()
} else await esbuild.build(o)
