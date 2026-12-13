<script setup lang="ts">
defineProps({ project: String })
</script>
<template>
  <svg v-if="project === 'Nexus'" class="nexus-art" viewBox="0 0 520 340" fill="none" aria-hidden="true">
    <defs>
      <pattern id="graph" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 1h2" stroke="#aaa99f" stroke-width="1.6"/>
      </pattern>
      <g id="cross" stroke="#797973"><path d="M-5 0H5M0-5V5"/></g>
    </defs>
    <rect x="8" y="8" width="505" height="324" fill="url(#graph)" opacity=".56"/>
    <g stroke="#99998f" stroke-width=".7">
      <path d="M10 170H510M260 13V327" stroke-dasharray="3 4"/>
      <path d="m36 290 448-240M94 45l332 250"/>
    </g>
    <use href="#cross" v-for="p in [[48,48],[464,48],[48,288],[464,288]]" :key="p.join()" :x="p[0]" :y="p[1]"/>
    <g transform="translate(260 170) rotate(-24)">
      <circle r="73" fill="#ff521c"/>
      <ellipse v-for="i in 38" :key="i" rx="172" ry="76" stroke="#1a1a17" stroke-width="1.3"
        :transform="'rotate(' + (i-19.5)*2.5 + ')'" />
    </g>
    <circle cx="93" cy="260" r="6" fill="#1b1b19"/>
    <circle cx="448" cy="69" r="6" fill="#ff521c"/>
  </svg>
  <svg v-else class="pair-art" viewBox="0 0 195 140" fill="none" aria-hidden="true">
    <g v-if="project === 'FlowOps'" stroke="#20201f" stroke-width="1.25">
      <path v-for="i in 21" :key="i" d="M-8 83h37C78 83 74 3 125 3h36" :transform="'translate(' + i + ' ' + i*2.4 + ')'"/>
      <circle cx="148" cy="28" r="17" fill="#ff501c" stroke="none"/>
    </g>
    <g v-else transform="translate(96 70) rotate(-24)">
      <ellipse v-for="i in 19" :key="i" :cx="i*4.2-42" rx="39" ry="56" stroke="#20201f" stroke-width="1.25"/>
      <circle cx="-36" r="18" fill="#ff501c"/>
    </g>
  </svg>
</template>
