<template>
  <ClientOnly>
    <div class="flex flex-wrap items-center justify-center gap-6">
      <Vue3Lottie
        ref="lottieAnimation"
        animation-link="https://assets2.lottiefiles.com/private_files/lf30_vcwnens3.json"
        :height="200"
        :width="200"
      />

      <div class="flex flex-col items-center gap-4">
        <div class="flex flex-wrap justify-center gap-3">
          <UButton
            label="Play"
            icon="i-lucide-play"
            @click="play"
          />
          <UButton
            label="Pause"
            icon="i-lucide-pause"
            @click="pause"
          />
          <UButton
            label="Stop"
            icon="i-lucide-square"
            @click="stop"
          />
        </div>

        <div class="flex flex-wrap justify-center gap-3">
          <UButton
            label="Reverse"
            icon="i-lucide-repeat"
            color="neutral"
            variant="outline"
            @click="toggleDirection"
          />
          <UButton
            label="# of frames"
            color="neutral"
            variant="outline"
            @click="getFrameCount"
          />
          <UButton
            label="# of seconds"
            color="neutral"
            variant="outline"
            @click="getTimeCount"
          />
        </div>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup>
const toast = useToast()

const lottieAnimation = ref(null)

const direction = ref('forward')

const play = () => {
  lottieAnimation.value.play()
}

const pause = () => {
  lottieAnimation.value.pause()
}

const stop = () => {
  lottieAnimation.value.stop()
}

const toggleDirection = () => {
  direction.value = direction.value === 'forward' ? 'reverse' : 'forward'

  pause()
  lottieAnimation.value.setDirection(direction.value)
  play()
}

const getFrameCount = () => {
  toast.add({
    title: `This animation has ${lottieAnimation.value.getDuration(true)} frames`,
    icon: 'i-lucide-film'
  })
}

const getTimeCount = () => {
  toast.add({
    title: `This animation takes ${lottieAnimation.value.getDuration(false)} seconds`,
    icon: 'i-lucide-timer'
  })
}
</script>
