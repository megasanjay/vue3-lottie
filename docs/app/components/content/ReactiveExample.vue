<template>
  <ClientOnly>
    <div class="flex flex-wrap items-center justify-center gap-6">
      <Vue3Lottie
        animation-link="https://assets10.lottiefiles.com/packages/lf20_swnrn2oy.json"
        :height="200"
        :width="200"
        :pause-animation="playState"
      />

      <UButton
        :label="playState ? 'Play animation' : 'Pause animation'"
        :icon="playState ? 'i-lucide-play' : 'i-lucide-pause'"
        size="lg"
        @click="playState = !playState"
      />
    </div>
  </ClientOnly>
</template>

<script setup>
const playState = ref(false)
</script>
