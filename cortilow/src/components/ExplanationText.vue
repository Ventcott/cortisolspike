<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  score: {
    type: Number,
    default: null,
  },
  aliment: {
    type: String,
    default: '',
  },
})

const lowTexts = [
  "U probably eat raw meat",
]

const midTexts = [
  "T'es dans un entre-deux chelou, ni stresse, ni chill.",
  "Ton corps sait pas trop quoi faire. Il attend des instructions.",
  "C'est le no man's land du cortisol. Ni guerre, ni paix.",
  "Ton stress est en mode veille. Comme ton PC a 3h du mat.",
  "Ton cortisol fait du surplace. Comme toi dans la vie.",
  "L'entre-deux. Comme cette sauce ni piquante ni douce au McDo.",
]

const highTexts = [
  "Foid Foid Foid please don't spike my cortisol",
]

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

const currentText = ref('')
const showText = ref(false)

const zoneClass = computed(() => {
  if (props.score === null) return ''
  if (props.score < 30) return 'zone-low'
  if (props.score > 70) return 'zone-high'
  return 'zone-mid'
})

watch(
  () => props.score,
  (newScore) => {
    showText.value = false

    setTimeout(() => {
      if (newScore === null) {
        currentText.value = ''
        return
      }
      if (newScore < 30) {
        currentText.value = pickRandom(lowTexts)
      } else if (newScore > 70) {
        currentText.value = pickRandom(highTexts)
      } else {
        currentText.value = pickRandom(midTexts)
      }
      showText.value = true
    }, 150)
  }
)
</script>

<template>
  <div class="min-h-[80px] flex items-center justify-center">
    <Transition name="slide">
      <div
        v-if="showText && currentText"
        :key="currentText"
        class="text-center max-w-lg px-4"
      >
        <p v-if="score !== null" class="text-sm uppercase tracking-widest mb-2 opacity-60">
          {{ aliment }} → score : {{ score }}/100
        </p>
        <p class="text-xl md:text-2xl font-bold leading-relaxed" :class="zoneClass">
          {{ currentText }}
        </p>
      </div>
    </Transition>
  </div>
</template>
