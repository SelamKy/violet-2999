import esbuild from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const watch = process.argv.includes('--watch')
const arg = (k, d) => process.argv.find(a => a.startsWith(k + '='))?.slice(k.length + 1) ?? d
const entry = arg('--entry', 'src/main.js')
const out = arg('--out', 'index.html')
const dist = { name: 'three-dist', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: resolve('node_modules/three/src/Three.js') })) } }
const emit = {
  name: 'emit',
  setup(b) {
    b.onEnd(async r => {
      if (r.errors.length) return
      const get = e => r.outputFiles.find(f => f.path.endsWith(e))?.text || ''
      const html = await readFile('src/template.html', 'utf8')
      const js = get('.js').replace(/<\/script/g, '<\\/script')
      const page = html.replace('/*CSS*/', () => get('.css')).replace('/*JS*/', () => js)
      await writeFile(out, page)
      console.log(out, (page.length / 1024).toFixed(0) + ' KB')
    })
  }
}
const o = { entryPoints: [entry], bundle: true, minify: true, format: 'iife', target: 'es2022', outdir: 'out', write: false, define: { DEV: String(process.argv.includes('--dev')) }, legalComments: 'none', loader: { '.woff2': 'dataurl', '.jpg': 'dataurl' }, plugins: [dist, emit], logLevel: 'warning' }
if (watch) {
  const c = await esbuild.context(o)
  await c.watch()
} else await esbuild.build(o)
