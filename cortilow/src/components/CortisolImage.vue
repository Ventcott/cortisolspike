<script setup>
import { watch, ref } from 'vue'

import epsteinLow from '@/assets/reference_DA/epstein_low_cortisol.png'
import goatisLow from '@/assets/reference_DA/cortisol_min_goatis.gif'

import epsteinHigh from '@/assets/reference_DA/epstein_max_cortisol.png'
import pigeonHigh from '@/assets/reference_DA/cortisol_max_pigeon.png'
import goatisHigh from '@/assets/reference_DA/goatis_max_coritsol.png'

const props = defineProps({
  score: {
    type: Number,
    default: null,
  },
})

const leftImage = ref(null)
const rightImage = ref(null)
const topImage = ref(null)
const showImages = ref(false)

watch(
  () => props.score,
  (newScore) => {
    showImages.value = false

    setTimeout(() => {
      if (newScore !== null && newScore < 30) {
        // Low cortisol layout
        leftImage.value = epsteinLow
        rightImage.value = goatisLow
        topImage.value = null
      } else if (newScore !== null && newScore > 70) {
        // High cortisol layout
        leftImage.value = epsteinHigh
        rightImage.value = goatisHigh
        topImage.value = pigeonHigh
      } else {
        leftImage.value = null
        rightImage.value = null
        topImage.value = null
      }
      if (leftImage.value || rightImage.value || topImage.value) {
        showImages.value = true
      }
    }, 100)
  }
)
</script>

<template>
  <!-- Top image (above gauge) -->
  <Transition name="fade">
    <div v-if="showImages && topImage" class="cortisol-img-top">
      <img :key="topImage" :src="topImage" alt="Cortisol top" />
    </div>
  </Transition>

  <!-- Left image (positioned absolute left of gauge) -->
  <Transition name="fade">
    <div v-if="showImages && leftImage" class="cortisol-img-left">
      <img :key="leftImage" :src="leftImage" alt="Cortisol left" />
    </div>
  </Transition>

  <!-- Right image (positioned absolute right of gauge) -->
  <Transition name="fade">
    <div v-if="showImages && rightImage" class="cortisol-img-right">
      <img :key="rightImage" :src="rightImage" alt="Cortisol right" />
    </div>
  </Transition>
</template>
