<template>
  <svg class="drawing" viewBox="0 0 540 460" fill="none" aria-hidden="true">
    <defs>
      <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r=".85" fill="#afa99e"/>
      </pattern>
      <pattern id="shade" width="3.6" height="3.6" patternUnits="userSpaceOnUse">
        <path d="M-1 1 1-1M0 3.6 3.6 0M2.6 4.6 4.6 2.6" stroke="#232320" stroke-width=".65"/>
      </pattern>
      <radialGradient id="fade"><stop offset=".52" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
      <mask id="vignette"><rect width="540" height="460" fill="url(#fade)"/></mask>
      <g id="plate" stroke="var(--edge, #292925)" stroke-width="1.45" stroke-linejoin="round">
        <path fill="var(--side)" d="M-160 0v18q0 4 8 8L-9 100q9 4.5 18 0l143-74q8-4 8-8V0Z"/>
        <path fill="var(--right)" stroke="none" d="M0 85v17q5 0 9-2l143-74q7-4 7-8V0Z"/>
        <path fill="url(#shade)" stroke="none" opacity=".75" d="M0 85v17q5 0 9-2l143-74q7-4 7-8V0Z"/>
        <path d="M-160 13q0 4 8 8L-9 95q9 4.5 18 0l143-74q8-4 8-8" stroke-width=".85" opacity=".85"/>
        <path fill="var(--face)" d="M-152 -8 -9 -82q9-4.5 18 0L152-8q16 8 0 16L9 82q-9 4.5-18 0L-152 8q-16-8 0-16Z"/>
      </g>
      <g id="screws" stroke="currentColor" stroke-width="1.1">
        <ellipse v-for="p in [[0, -72],[0,72],[-139,0],[139,0]]" :key="p[0] + ':' + p[1]" :cx="p[0]" :cy="p[1]" rx="3.4" ry="1.8"/>
      </g>
      <g id="traces" stroke="currentColor" stroke-width="1.1">
        <path d="M36 0H87l14-14h17M32 6h54l12 12h15M23 12h53l16 16M22 17h40l12 12v8M20 23h30l12 12M24 30h18l14 14M45-6h36l17-17M30-12h38l17-17M32-18h24l16-16M20-25h20l14-14M41 0h91"/>
        <circle v-for="p in [[118,-14],[113,18],[92,28],[74,37],[62,35],[56,44],[98,-23],[85,-29],[72,-34],[54,-39],[132,0]]" :key="p[0]" :cx="p[0]" :cy="p[1]" r="2"/>
      </g>
      <g id="register" stroke="#74746d" stroke-width="1"><path d="M-5 0H5M0-5V5"/></g>
      <g id="vents" stroke="currentColor" stroke-width="2"><path v-for="i in 17" :key="i" :d="'M'+i*4+' 0v7'"/></g>
    </defs>
    <rect width="540" height="460" mask="url(#vignette)" fill="url(#dots)" opacity=".65"/>
    <g stroke="#a6a59c" stroke-width=".8">
      <path d="M33 102H510M33 362H510M74 21V431M466 21V431" opacity=".42"/>
      <path d="m52 225 414-214M89 14l415 215M48 318l413-214M70 104l423 219M69 217l393 204M71 424l402-208" opacity=".7"/>
      <path d="M270 8V449M110 73V381M430 75V381" stroke-dasharray="4 4"/>
    </g>
    <use href="#register" x="74" y="102"/><use href="#register" x="466" y="102"/>
    <use href="#register" x="74" y="362"/><use href="#register" x="466" y="362"/>
    <g transform="translate(270 320)">
      <path d="M-165 30 0-55l165 85L0 115Z" fill="url(#shade)" opacity=".36"/>
      <use href="#plate" style="--face:#41413d; --side:#252523; --right:#191917;--edge:#151513"/>
      <g color="#cccac0">
        <use href="#screws"/>
        <use href="#traces" opacity=".62"/><use href="#traces" transform="rotate(180)" opacity=".62"/>
        <use href="#vents" transform="translate(24 77) skewY(-27.4) scale(1.55 1)" opacity=".53"/>
        <path d="M-149 17l46 24v5l-46-24zM-93 46l26 14v5l-26-14z" stroke="currentColor" fill="#10100f" stroke-width=".7"/>
      </g>
      <g transform="translate(-43 68) skewY(27)" fill="#ff5a27"><circle r="2.4"/><circle cx="9" r="2.4"/><circle cx="18" r="2.4"/></g>
    </g>
    <g transform="translate(270 219)">
      <use href="#plate" style="--face:#ff5b21; --side:#f8480c; --right:#d94312;--edge:#9d2b0a"/>
      <g color="#882606">
        <use href="#screws"/><use href="#traces"/><use href="#traces" transform="rotate(180)"/>
        <use href="#vents" transform="translate(-135 17) skewY(27.4)"/>
        <path d="M-47 65v7l16 8v-7zM-26 76v7l9 5v-7z" fill="currentColor"/>
        <path d="M28 76l80-41" stroke="#ffb692" stroke-width="2.5"/>
      </g>
      <g transform="matrix(.82 .424 -.82 .424 0 0)" stroke="#89230b">
        <rect x="-43" y="-43" width="86" height="86" fill="#ff7a45"/>
        <rect x="-35" y="-35" width="70" height="70" fill="#f9490c"/>
        <path v-for="i in 11" :key="i" :d="'M'+(i*6-36)+' 35v12M35 '+(i*6-36)+'h12'"/>
      </g>
    </g>
    <g transform="translate(270 118)">
      <use href="#plate" style="--face:#fbfaf6;--side:#ebeae4;--right:#cecdc6"/>
      <use href="#screws"/>
      <path d="M-148 15v7m5-4v7m5-4v7m6-4v7" stroke="#191918" stroke-width="2"/>
      <path d="M-55 60v7l31 16v-7z" stroke="#292925" fill="#191918"/>
      <path d="M-114 30v6l9 5v-6z" fill="#ff501c"/>
      <use href="#vents" transform="translate(61 58) skewY(-27.4)" />
      <g transform="matrix(.84 .435 -.84 .435 0 0)" stroke-width="11" stroke="#191918" stroke-linejoin="miter">
        <path d="M-26-29 -55 0l29 29M26-29 55 0 26 29"/>
        <path d="M10-39 -10 39" stroke="#ff501c"/>
      </g>
    </g>
    <g stroke="#494943" stroke-width="1">
      <path d="M357 105l52-49h97M175 217l-47-45H27M378 322l45-41h83"/>
      <g fill="#282824" stroke="#faf9f6" stroke-width="1.5">
        <circle cx="357" cy="105" r="3.7"/><circle cx="175" cy="217" r="3.7"/><circle cx="378" cy="322" r="3.7"/>
      </g>
    </g>
    <g class="figure-label" fill="#343431" letter-spacing="1">
      <text x="418" y="47">FRONTEND</text>
      <text x="29" y="163">BACKEND</text>
      <text x="431" y="272">DATA</text>
    </g>
  </svg>
</template>
