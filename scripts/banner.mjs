// Render the same drawing as the profile without shipping Vue, CSS or fonts to GitHub.
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

await mkdir('assets', { recursive: true })
const vite = await createServer({ optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false }, appType: 'custom' })
let artwork
try {
  const { default: Drawing } = await vite.ssrLoadModule('/src/components/StackDrawing.vue')
  artwork = await renderToString(createSSRApp(Drawing))
} finally {
  await vite.close()
}
const mark = (await readFile('public/xm.svg', 'utf8')).replace(/<\/?svg[^>]*>/g, '')
const layer = artwork.match(/<g id="plate"[^]*?<\/g>/)[0]
const drawing = artwork
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<svg[^>]*>|<\/svg>/g, '')
  .replace(layer, '')
  .replace(/<use href="#plate" style="([^"]+)"[^>]*><\/use>/g, (_, style) => {
    const colors = Object.fromEntries(style.split(';').filter(x => x.trim()).map(x => x.trim().split(/:\s*/)))
    return layer.replace(' id="plate"', '').replace(/var\((--\w+).*?\)/g, (_, key) => colors[key] ?? '#292925')
  })
  .replace(/class="figure-label"/g, 'font-family="monospace" font-weight="bold" font-size="16"')
  .replace(/ href="#/g, ' xlink:href="#')

for (const dark of [false, true]) {
  const paper = dark ? '#191a1d' : '#faf9f6'
  const ink = dark ? '#faf9f6' : '#191918'
  const soft = dark ? '#d5d4cc' : '#50504c'
  const art = dark ? drawing.replace('fill="#343431"', 'fill="#f8f7f2"').replace('stroke="#494943"', 'stroke="#e1e0dc"').replace('fill="#41413d"', 'fill="#555552"') : drawing
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1080 272" width="1080" height="272" role="img" aria-labelledby="title">
<title id="title">XiaoMiaoJian · Java Backend / Full-Stack</title>
<rect width="1080" height="272" rx="8" fill="${paper}"/>
<g transform="translate(56 39)">${mark.replace('#191918', ink)}</g>
<path d="M138 40v25" stroke="${soft}" opacity=".5"/>
<text x="157" y="60" fill="${soft}" font-family="monospace" font-size="20" letter-spacing="2">DEVELOPER PROFILE</text>
<g font-family="Helvetica, Arial, sans-serif">
  <text x="51" y="163" font-size="94" font-weight="bold" letter-spacing="-3" textLength="551" lengthAdjust="spacingAndGlyphs" fill="${ink}">XiaoMiaoJian</text>
  <path fill="#ff501c" d="M606 151h12v12h-12z"/>
  <text x="56" y="224" font-size="32" font-weight="500" letter-spacing="-1" fill="${ink}">Java Backend<tspan fill="#ff501c">  /  </tspan>Full-Stack</text>
</g>
<g fill="none" color="#21211e" transform="translate(695 3) scale(.58)">${art}</g>
</svg>`
  if (svg.includes('var(') || svg.includes('undefined') || svg.includes('href="#plate"')) throw Error('Unresolved SVG reference')
  await writeFile('assets/profile-banner' + (dark ? '-dark' : '') + '.svg', svg)
}
