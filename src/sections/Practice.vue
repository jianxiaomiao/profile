<script setup lang="ts">
import { ref } from 'vue'
import SectionHeading from '../components/SectionHeading.vue'
import Icon from '../components/Icon.vue'
import { practices } from '../data/engineering'
import type { Section } from '../data/profile'

defineProps<{ section: Section }>()
const active = ref(0)
</script>
<template>
  <section class="block" :id="section.id" aria-labelledby="practice-title">
    <SectionHeading :section="section"/>
    <div v-for="(item, index) in practices" :key="item.title" class="case">
      <h3>
        <button :aria-expanded="active === index" :aria-controls="'solution-' + index" @click="active = active === index ? -1 : index">
          <span class="mono">0{{ index + 1 }}</span>
          <strong>{{ item.title }}</strong>
          <span>{{ item.question }}</span>
          <Icon name="plus"/>
        </button>
      </h3>
      <div :id="'solution-' + index" v-show="active === index" class="solution">
        <div class="mono">{{ item.repo }}</div>
        <div>
          <strong>{{ item.mechanism }}</strong>
          <p>{{ item.solution }}</p>
          <div class="sources">
            <a v-for="[label, url] in item.evidence" :key="url" class="evidence" :href="url" target="_blank" rel="noopener">{{ label }}<Icon name="external"/></a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solution strong { display: block; font-weight: 580; color: var(--ink); line-height: 1.6; margin-bottom: 5px }
.sources { display: flex; gap: 22px; flex-wrap: wrap }
@media (max-width: 700px) {
  .solution strong { font-size: 14px }
  .sources { gap: 0 16px }
  .evidence { font-size: 13px; margin-top: 3px }
}
</style>
