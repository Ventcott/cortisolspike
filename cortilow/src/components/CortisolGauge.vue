<script setup>
import { computed } from 'vue'

import jaugeImg from '@/assets/reference_DA/jauge.png'

const props = defineProps({
  score: {
    type: Number,
    default: null,
  },
})

const needleRotation = computed(() => {
  if (props.score === null) return -90
  // Map 0–100 → -90° (green / left) to +90° (red / right)
  return (props.score / 100) * 180 - 90
})
</script>

<template>
  <div class="gauge-container">
    <img :src="jaugeImg" alt="Cortisol gauge" class="gauge-bg" />

    <!-- SVG teardrop needle -->
    <svg
      class="gauge-needle"
      :style="{ transform: `rotate(${needleRotation}deg)` }"
      viewBox="0 0 60 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="needle-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="white" flood-opacity="0.6"/>
        </filter>
      </defs>
      <path
        d="M 30 0
           C 30 0, 12 40, 12 70
           C 12 80, 14 90, 20 98
           C 24 103, 27 106, 30 110
           C 33 106, 36 103, 40 98
           C 46 90, 48 80, 48 70
           C 48 40, 30 0, 30 0
           Z"
        fill="white"
        stroke="rgba(255,255,255,0.3)"
        stroke-width="1"
        filter="url(#needle-glow)"
      />
    </svg>
  </div>
</template>
