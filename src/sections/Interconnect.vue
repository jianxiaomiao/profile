<script setup lang="ts">
import { computed, ref } from 'vue'
import Icon from '../components/Icon.vue'
import SectionHeading from '../components/SectionHeading.vue'
import { links, type Section } from '../data/profile'
import { systems } from '../data/engineering'

defineProps<{ section: Section }>()
const selected = ref(0)
const system = computed(() => systems[selected.value])
</script>

<template>
  <section class="block interconnect" :id="section.id" aria-labelledby="systems-title">
    <SectionHeading :section="section"/>
    <div class="network">
      <div class="diagram" role="group" aria-label="选择系统查看职责。Nexus 异步投递工单到 FlowOps，向 NewCrisp 申请授权。NewCrisp 回查 Nexus 会话。">
        <button v-for="(node, i) in systems" :key="node.repo" :aria-pressed="selected === i"
          aria-controls="system-info" @click="selected = i">
          <svg width="35" height="35" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <g v-if="i === 0">
              <path d="M2 12 18 4l16 8-16 8zM2 24l6-3 10 5 10-5 6 3-16 8z"/>
              <path d="m2 18 5-2.5L18 21l11-5.5 5 2.5-16 8z" fill="var(--accent)" stroke="none"/>
            </g>
            <g v-else-if="i === 1">
              <path d="M9 9h16v18H9V9M9 18h16"/>
              <path d="M4 4h10v10H4zM20 22h10v10H20z" fill="var(--node)"/>
              <circle cx="25" cy="9" r="5" stroke="none" fill="var(--accent)"/>
            </g>
            <g v-else>
              <path d="M3 6h30v21H17l-8 6v-6H3z"/>
              <path d="M9 16h4m3 0h4m3 0h4" stroke="var(--accent)" stroke-width="3"/>
            </g>
          </svg>
          {{ node.name }}
        </button>
        <div class="routes" aria-hidden="true" :class="{ tickets: selected !== 2, chat: selected !== 1 }">
          <svg viewBox="0 0 100 200" preserveAspectRatio="none" fill="none">
            <path class="ticket" d="M0 80H11Q16 80 16 73V57Q16 50 21 50H100"/>
            <path class="grant" d="M0 100H21Q26 100 26 107V128Q26 135 31 135H100"/>
            <path class="verify" d="M100 169H17Q12 169 12 162V127Q12 120 7 120H0" stroke-dasharray="4 3"/>
          </svg>
          <span class="ticket">异步工单</span><span class="grant">申请授权</span><span class="verify">核验会话</span>
        </div>
      </div>
      <div id="system-info" aria-live="polite" aria-atomic="true">
        <div class="work-id mono"><span>0{{ selected + 1 }}</span><i/>{{ system.name }}</div>
        <h3>{{ system.role }}</h3>
        <p>{{ system.detail }}</p>
        <div class="work-links">
          <a :href="links.github + '/' + system.repo" target="_blank" rel="noopener" :aria-label="system.name + ' 项目仓库'"><Icon name="github"/>GitHub<Icon name="external"/></a>
          <a :href="system.file" target="_blank" rel="noopener">{{ system.label }}<Icon name="external"/></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.network { display: grid; grid-template-columns: 56% 1fr; gap: 6%; align-items: center }
.diagram {
  display: grid; grid-template-columns: 30% 40% 30%; grid-template-rows: 1fr 1fr;
  height: 266px; padding: 12px 5%; align-items: center;
  background: radial-gradient(circle, #d7d5cc 0.9px, transparent 1px) 50% 50% / 14px 14px, #f4f3ed;
  border: 1px solid #dbdad3; border-radius: 7px
}
.diagram button {
  --node: var(--paper);
  height: 80px; display: flex; align-items: center; justify-content: center; gap: 11px;
  background: var(--node); font-size: clamp(17px, 1.5vw, 22px); font-weight: 580;
  letter-spacing: -.04em; border: 1px solid #93928a; border-radius: 5px; grid-column: 3; z-index: 1
}
.diagram button:first-child { grid-area: 1/1/3/2 }
.diagram button[aria-pressed=true] { --node: var(--ink); color: var(--paper); border-color: var(--ink) }
.diagram button:hover { border-color: var(--accent) }
.routes { grid-area: 1/2/3/3; position: relative; height: 100%; --flow: #96958e; --support: #96958e }
.routes.tickets { --flow: var(--accent) }
.routes.chat { --support: var(--accent) }
.routes svg { width: 100%; height: 100%; position: absolute }
.routes path { stroke-width: 1.55; vector-effect: non-scaling-stroke }
.ticket { color: var(--flow) }
.grant, .verify { color: var(--support) }
.routes path { stroke: currentColor }
.routes span { position: absolute; left: 0; right: 0; padding-left: 22%; text-align: center; font-size: 13px; font-weight: 500; line-height: 1.25; transform: translateY(calc(-100% - 5px)); color: var(--secondary) }
.routes .ticket { top: 25%; --arrow: var(--flow) }
.routes .grant { top: 67.5%; --arrow: var(--support) }
.routes .verify { top: 84.5%; --arrow: var(--support) }
.routes span:not(.verify)::after, .routes::before { content: ''; position: absolute; top: 100%; right: 0; border-block: 5px solid transparent; border-left: 8px solid var(--arrow) }
.routes::before { left: 0; right: auto; top: calc(60% - 5px); --arrow: var(--support); transform: rotate(180deg) }
#system-info { align-self: center }
#system-info .work-id { color: #bb390d }
#system-info h3 { font-size: 26px; margin: 14px 0 10px; letter-spacing: -.035em }
#system-info p { color: var(--secondary); line-height: 1.8; text-wrap: pretty }
#system-info .work-links { margin-top: 15px }
@media (max-width: 1100px) {
  .network { grid-template-columns: 54% 1fr; gap: 4% }
  .diagram button { flex-direction: column; gap: 4px; font-size: 16px }
  .diagram button svg { width: 28px; height: 28px }
  #system-info p { font-size: 15px }
}
@media (max-width: 800px) {
  .network { display: block }
  .diagram { padding: 0 3%; height: 196px }
  .diagram button { font-size: clamp(13px, 4vw, 17px); height: 70px; gap: 3px }
  .routes span { font-size: 11px; padding-left: 25% }
  .routes span:not(.verify)::after, .routes::before { border-left-width: 6px }
  #system-info { margin-top: 19px }
  #system-info h3 { font-size: 20px; margin: 9px 0 }
  #system-info .work-links { margin-top: 5px }
}
</style>
