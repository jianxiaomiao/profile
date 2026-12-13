<script setup lang="ts">
defineProps<{ name: keyof typeof paths | 'github' | 'globe' }>()
const paths = {
  external: 'M5 19 19 5M5 5h14v14',
  down: 'M5 5l14 14M5 19h14V5',
  up: 'M12 21V3m-8 8 8-8 8 8',
  list: 'M3 5h18M3 12h18M3 19h18',
  menu: 'M2 8h20M2 16h20',
  close: 'M4 4l16 16M20 4 4 20',
  plus: 'M3 12h18M12 3v18',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
}
</script>
<template>
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path v-if="name === 'github'" fill="currentColor" stroke="none" d="M12 .6A11.7 11.7 0 0 0 8.3 23.4c.6.1.8-.25.8-.57v-2.2c-3.3.72-4-1.4-4-1.4-.54-1.37-1.31-1.73-1.31-1.73-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.22 1.8 1.22 1.06 1.8 2.77 1.28 3.45.98.1-.76.41-1.28.75-1.57-2.62-.3-5.38-1.31-5.38-5.83 0-1.29.46-2.34 1.21-3.16-.12-.3-.53-1.5.12-3.12 0 0 .99-.32 3.24 1.2a11.2 11.2 0 0 1 5.9 0C17.21 4.98 18.2 5.3 18.2 5.3c.65 1.62.24 2.82.12 3.12.75.82 1.21 1.87 1.21 3.16 0 4.53-2.76 5.53-5.4 5.82.43.37.8 1.09.8 2.21v3.22c0 .32.21.68.82.56A11.7 11.7 0 0 0 12 .6Z"/>
    <g v-else-if="name === 'globe'"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></g>
    <path v-else :d="paths[name]"/>
  </svg>
</template>
