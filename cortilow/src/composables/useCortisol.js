import { ref, computed } from 'vue'
import { getScore } from '@/data/cortisolMap.js'

export function useCortisol() {
    const score = ref(null)
    const aliment = ref('')

    const zone = computed(() => {
        if (score.value === null) return null
        if (score.value < 30) return 'low'
        if (score.value > 70) return 'high'
        return 'mid'
    })

    function generateScore(food) {
        aliment.value = food
        score.value = getScore(food)
    }

    return {
        score,
        aliment,
        zone,
        generateScore,
    }
}
