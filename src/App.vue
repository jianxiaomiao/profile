<script setup lang="ts">
import { ref, nextTick } from 'vue'
import Icon from './components/Icon.vue'
import SectionHeading from './components/SectionHeading.vue'
import StackDrawing from './components/StackDrawing.vue'
import Works from './sections/Works.vue'
import Interconnect from './sections/Interconnect.vue'
import Practice from './sections/Practice.vue'
import { links, sections, stack } from './data/profile'

const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)

function closeMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  nextTick(() => menuButton.value?.focus())
}
</script>

<template>
  <a class="skip" href="#main">跳到正文</a>
  <header class="wrap masthead" id="top" @keydown.esc="closeMenu">
    <a class="brand" href="#top" aria-label="小淼，回到顶部" @click="menuOpen = false">
      <img src="/xm.svg" width="58" height="26" alt="XM">
      <span>Developer Profile</span>
    </a>
    <button class="menu-button" ref="menuButton" @click="menuOpen = !menuOpen" aria-controls="nav" :aria-expanded="menuOpen" :aria-label="menuOpen ? '关闭导航' : '打开导航'">
      <Icon :name="menuOpen ? 'close' : 'menu'"/>
    </button>
    <nav id="nav" :class="{ open: menuOpen }" aria-label="主导航">
      <a v-for="item in sections" :key="item.id" :href="'#' + item.id" @click="menuOpen = false">{{ item.title }}</a>
      <a class="contact-link" href="#contact" @click="menuOpen = false">联系我 <Icon name="down"/></a>
    </nav>
  </header>

  <main class="wrap" id="main">
    <section class="hero" aria-label="个人概览">
      <div class="intro">
        <div class="status"><i></i>正在寻找实习机会</div>
        <h1>XiaoMiaoJian<span></span></h1>
        <p class="role">小淼 <i></i> Java 后端 / 全栈开发</p>
        <p class="summary">河北工程大学软件工程专业本科生。<span>从工单流转到实时客服，我关注系统在断线、重试和并发请求下的表现。</span></p>
        <div class="actions">
          <a :href="links.github" target="_blank" rel="noopener"><Icon name="github"/>GitHub <Icon name="external"/></a>
          <a :href="links.portfolio" target="_blank" rel="noopener"><Icon name="globe"/>Codeville <Icon name="external"/></a>
        </div>
      </div>
      <StackDrawing/>
    </section>

    <Works :section="sections[0]"/>
    <Interconnect :section="sections[1]"/>
    <Practice :section="sections[2]"/>

    <section class="block" id="stack" aria-labelledby="stack-title">
      <SectionHeading :section="sections[3]"/>
      <div class="stack-row" v-for="[name, en, level, tech] in stack" :key="name">
        <div><h3>{{ name }}</h3><span class="mono">{{ en }}</span></div>
        <p>{{ tech }}</p><span>{{ level }}</span>
      </div>
    </section>

    <section class="block about" id="about" aria-labelledby="about-title">
      <SectionHeading :section="sections[4]"/>
      <div>
        <p>我习惯从用户的一次操作，追到后端的一次写入。</p>
        <p>比如访客发完消息就断了网，重新上线后，怎样才能接上刚才的对话？我喜欢做全栈开发，因为能沿着这个问题，从界面一直查到消息序号和存储逻辑。</p>
        <p>目前在寻找 Java 后端或全栈开发实习，也在探索 AI Agent 如何辅助文档阅读和开发工作。</p>
      </div>
    </section>
  </main>

  <footer id="contact">
    <div class="wrap">
      <div class="contact-body">
        <div><h2>联系我</h2><p>欢迎通过 GitHub 交流项目与实习机会。</p></div>
        <div class="contact-list">
          <a v-for="(url, type) in links" :key="type" :href="url" target="_blank" rel="noopener">
            {{ { github: 'GitHub', website: '个人网站', portfolio: 'Codeville' }[type] }}
            <span>{{ url.replace('https://', '') }}</span><Icon name="external"/>
          </a>
        </div>
      </div>
      <div class="end"><span>© XiaoMiaoJian</span><a href="#top">返回顶部 <Icon name="up"/></a></div>
    </div>
  </footer>
</template>
