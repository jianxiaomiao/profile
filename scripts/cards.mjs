// Reuse the Vue drawings and node glyphs, keeping GitHub assets self-contained.
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { writeFile } from 'node:fs/promises'

const vite = await createServer({ optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false }, appType: 'custom' })
const strip = html => html.replace(/<!--[\s\S]*?-->|<\/?svg[^>]*>|\sdata-v-[a-f0-9]+/g, '')
const work = []
const names = ['Nexus', 'FlowOps', 'NewCrisp']
let icons
try {
  const { default: Drawing } = await vite.ssrLoadModule('/src/components/WorkDrawing.vue')
  const { default: Network } = await vite.ssrLoadModule('/src/sections/Interconnect.vue')
  for (const project of names) {
    const svg = await renderToString(createSSRApp(Drawing, { project }))
    work.push(strip(svg).replace(/ href="#/g, ' xlink:href="#'))
  }
  const network = await renderToString(createSSRApp(Network, {
    section: { id: 'systems', title: '系统协作', en: 'System Interconnect' }
  }))
  icons = [...network.matchAll(/<button\b[^>]*>[\s\S]*?(<svg\b[^>]*>[\s\S]*?<\/svg>)/g)]
    .map(m => strip(m[1]))
  if (icons.length !== 3) throw Error('Expected three system icons')
} finally { await vite.close() }

const accent = '#ff501c'
for (const dark of [false, true]) {
  const bg = dark ? '#191a1d' : '#f6f5f0'
  const paper = dark ? '#232428' : '#fffefa'
  const ink = dark ? '#faf9f6' : '#191918'
  const muted = dark ? '#d4d3ca' : '#484842'
  const rule = dark ? '#666762' : '#bdbdb4'
  const label = dark ? '#ff875a' : '#b4360a'
  const mono = (x,y,text) => `<text x="${x}" y="${y}" font-family="monospace" font-size="24" letter-spacing="2" fill="${label}">${text}</text>`
  async function save(file,title,h,body) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="${h}" viewBox="0 0 1080 ${h}" font-family="Helvetica,Arial,sans-serif" fill="${ink}" role="img" aria-labelledby="title">
<title id="title">${title}</title>
<defs><pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.4" fill="${rule}"/></pattern></defs>
<rect width="1080" height="${h}" rx="9" fill="${bg}"/>
${body}
</svg>`
    if (/var\(|undefined|<script|<style|<image|<foreignObject|href="(?!#)/i.test(svg)) throw Error(file)
    await writeFile('assets/' + file + (dark ? '-dark' : '') + '.svg', svg + '\n')
  }
  const subtitles = ['Developer API Platform','Workflow &amp; Ticketing','Customer Support']
  for (const [i,name] of names.entries()) {
    const primary = i === 0
    const h = primary ? 318 : 206
    const art = work[i].replace(/#1a1a17|#1b1b19|#20201f/g,ink)
    const transform = primary ? 'translate(548 2) scale(.925)' : 'translate(659 10) scale(1.33)'
    await save(name.toLowerCase(),name + ' · ' + subtitles[i],h,`
${primary ? '' : '<rect x="570" width="412" height="206" fill="url(#dots)" opacity=".6"/>'}
<g transform="${transform}" fill="none">${art}</g>
${mono(54,primary?54:46, ['01  /  FEATURED','02  /  WORKFLOW','03  /  MESSAGING'][i])}
<text x="49" y="${primary?151:119}" font-size="${primary?100:76}" font-weight="bold" letter-spacing="-3">${name}</text>
<text x="54" y="${primary?204:169}" font-size="37" letter-spacing="-1" fill="${muted}">${subtitles[i]}</text>
${primary ? `<path d="M54 235h415" stroke="${rule}"/><text x="54" y="277" font-size="25" font-family="monospace" fill="${muted}">Java 21 · Spring Boot · MySQL</text>` : ''}
<path d="M1009 65l32-32m-30 0h30v30" stroke="${ink}" stroke-width="4" fill="none"/>`)
  }

  function node(i,x,y) {
    const fg = i ? ink : bg
    const fill = i ? paper : ink
    const icon = icons[i].replaceAll('currentColor', fg).replaceAll('var(--node)',fill).replaceAll('var(--accent)',accent)
    return `<g transform="translate(${x} ${y})">
<rect width="260" height="134" rx="9" fill="${fill}" stroke="${i?rule:ink}" stroke-width="2"/>
<g transform="translate(103 11) scale(1.5)" fill="none" stroke="${fg}" stroke-width="1.7">${icon}</g>
<text x="130" y="108" font-size="40" text-anchor="middle" font-weight="bold" letter-spacing="-1" fill="${fg}">${names[i]}</text></g>`
  }
  await save('interconnect','Nexus → FlowOps 异步投递工单 · Nexus → NewCrisp 申请授权 · NewCrisp → Nexus 核验会话',396,`
<rect width="1080" height="396" fill="url(#dots)" opacity=".7"/>
<g fill="none" stroke="${accent}" stroke-width="4">
<path d="M294 167h47q19 0 19-19v-28q0-19 19-19h391"/>
<path d="M294 201h82q19 0 19 19v26q0 19 19 19h356"/>
<path d="M786 333H357q-19 0-19-19v-60q0-19-19-19h-10" stroke-dasharray="10 8" stroke="${muted}"/></g>
<path fill="${accent}" d="M786 101l-21-11v22zM786 265l-21-11v22z"/>
<path fill="${muted}" d="M294 235l21-11v22z"/>
<g font-family="PingFang SC,Microsoft YaHei,sans-serif" text-anchor="middle" font-size="34" font-weight="500">
<text x="573" y="82">HTTP 异步工单</text>
<text x="583" y="245">申请客服授权</text>
<text x="583" y="318">核验会话状态</text></g>
${node(0,34,134)}${node(1,786,34)}${node(2,786,228)}`)
}
