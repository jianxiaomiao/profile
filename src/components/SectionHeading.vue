<script setup lang="ts">
import type { Section } from '../data/profile'
defineProps<{ section: Section }>()
</script>
<template>
  <div class="section-heading">
    <h2 :id="section.id + '-title'">{{ section.title }}</h2>
    <span class="mono" lang="en">{{ section.en }}</span>
    <slot />
  </div>
</template>
