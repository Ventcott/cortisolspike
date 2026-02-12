<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])
const input = ref('')

function onSubmit() {
  const value = input.value.trim()
  if (value) {
    emit('search', value)
  }
}
</script>

<template>
  <form @submit.prevent="onSubmit" class="flex gap-3 w-full max-w-md">
    <input
      v-model="input"
      type="text"
      placeholder="Entre un aliment..."
      class="input input-bordered search-input flex-1 bg-base-200/50 text-white text-lg border-gray-700 focus:outline-none placeholder-gray-500"
    />
    <button type="submit" class="btn btn-primary text-lg px-6">
      🔍 Analyser
    </button>
  </form>
</template>
