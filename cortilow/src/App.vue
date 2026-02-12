<script setup>
import { watch } from 'vue'
import CortisolImage from './components/CortisolImage.vue'
import CortisolGauge from './components/CortisolGauge.vue'
import SearchBar from './components/SearchBar.vue'
import ExplanationText from './components/ExplanationText.vue'
import { useCortisol } from './composables/useCortisol.js'
import { useAudio } from './composables/useAudio.js'

const { score, aliment, zone, generateScore } = useCortisol()
const { playForZone, stopAll } = useAudio()

function onSearch(food) {
  generateScore(food)
}

// Play audio when zone changes
watch(zone, (newZone) => {
  if (newZone !== null) {
    playForZone(newZone)
  }
})
</script>

<template>
  <div class="min-h-screen w-full flex flex-col items-center justify-center gap-6 px-4 py-8">
    <!-- Titre -->
    <h1 class="text-4xl md:text-5xl font-black tracking-tight text-white/90 mb-2"
        :class="{
          'zone-low': zone === 'low',
          'zone-mid': zone === 'mid',
          'zone-high': zone === 'high',
        }">
      CORTISOL METER
    </h1>
    <p class="text-gray-500 text-sm uppercase tracking-widest -mt-4 mb-4">
      fake science • real vibes
    </p>

    <!-- Gauge area with images around it -->
    <div class="gauge-area">
      <!-- Top image (above gauge) -->
      <CortisolImage :score="score" />

      <!-- The gauge itself -->
      <CortisolGauge :score="score" />
    </div>

    <!-- Score display -->
    <div v-if="score !== null" class="text-6xl font-black tabular-nums" :class="{
      'zone-low': zone === 'low',
      'zone-mid': zone === 'mid',
      'zone-high': zone === 'high',
    }">
      {{ score }}
    </div>

    <!-- Barre de recherche -->
    <SearchBar @search="onSearch" />

    <!-- Texte explicatif -->
    <ExplanationText :score="score" :aliment="aliment" />
  </div>
</template>
