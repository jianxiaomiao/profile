<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import Icon from '../components/Icon.vue'
import WorkDrawing from '../components/WorkDrawing.vue'
import { links, projects } from '../data/profile'

import type { Section } from '../data/profile'
defineProps<{ section: Section }>()
const layouts = { grid: '图文视图', list: '列表视图' }
const layout = ref<keyof typeof layouts>('grid')
</script>
<template>
  <section class="block" :id="section.id" aria-labelledby="works-title">
    <SectionHeading :section="section">
      <div class="switch" role="group" aria-label="项目布局">
        <button v-for="(label, type) in layouts" :key="type"
          :aria-label="label" :title="label" :aria-pressed="layout === type" @click="layout = type">
          <Icon :name="type"/>
        </button>
      </div>
    </SectionHeading>
    <div :class="['works', layout]">
      <article v-for="(project, index) in projects" :key="project.name"
        :class="layout === 'list' || index > 2 ? 'compact' : index === 0 ? 'feature' : 'pair'">
        <WorkDrawing v-if="layout === 'grid' && index < 3" :project="project.name"/>
        <div class="work-id mono">
          <span>0{{ index + 1 }}</span>
          <template v-if="index === 0 && layout === 'grid'"><i></i> Featured</template>
        </div>
        <div class="work-title">
          <h3>{{ project.name }}</h3><p>{{ project.title }}</p>
        </div>
        <div class="details">
          <p>{{ project.description }}</p>
          <ul class="tags"><li v-for="tag in project.tags" :key="tag">{{ tag }}</li></ul>
        </div>
        <div class="work-links">
          <a :href="links.github + '/' + project.repo" target="_blank" rel="noopener" :aria-label="project.name + ' GitHub 仓库'">
            <Icon name="github"/>GitHub <Icon name="external"/>
          </a>
          <a v-if="project.demo" :href="project.demo" target="_blank" rel="noopener" aria-label="在线体验 Portal">在线体验 <Icon name="external"/></a>
        </div>
      </article>
    </div>
  </section>
</template>
