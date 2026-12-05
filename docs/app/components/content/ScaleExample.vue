<template>
  <ClientOnly>
    <div class="flex flex-wrap items-center justify-center gap-4">
      <template
        v-for="scale in scales"
        :key="scale"
      >
        <Vue3Lottie
          animation-link="https://raw.githubusercontent.com/logoanim/lottie/main/skateboard-6.json"
          :height="200"
          :width="200"
          :scale="scale"
        />
      </template>
    </div>
  </ClientOnly>
</template>

<script setup>
const scales = [1, 2, 3]
</script>
