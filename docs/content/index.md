---
title: Home
description: A simple component library that adds support for Lottie animations in your Vue 3/Nuxt applications.
seo:
  title: Home
  description: A simple component library that adds support for Lottie animations in your Vue 3/Nuxt applications.
---

::u-page-hero{class="dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---
#top
:hero-background

#title
Vue 3 [Lottie]{.text-primary}

#description
A simple component library that adds support for Lottie animations in your Vue 3 and Nuxt applications.

#links
  :::u-button
  ---
  size: xl
  to: /introduction/installation
  trailing-icon: i-lucide-arrow-right
  ---
  Get started
  :::

  :::u-button
  ---
  color: neutral
  icon: i-simple-icons-github
  size: xl
  to: https://github.com/megasanjay/vue3-lottie
  target: _blank
  variant: outline
  ---
  Open on GitHub
  :::

#default
  :::prose-pre
  ---
  code: |
    <script setup>
    import { Vue3Lottie } from 'vue3-lottie'
    import AstronautJSON from './astronaut.json'
    </script>

    <template>
      <Vue3Lottie :animation-data="AstronautJSON" :height="200" :width="200" />
    </template>
  filename: App.vue
  ---

  ```vue [App.vue]
  <script setup>
  import { Vue3Lottie } from 'vue3-lottie'
  import AstronautJSON from './astronaut.json'
  </script>

  <template>
    <Vue3Lottie :animation-data="AstronautJSON" :height="200" :width="200" />
  </template>
  ```
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
What's included

#features
  :::u-page-feature
  ---
  icon: i-lucide-square-plus
  ---
  #title
  Extended API

  #description
  Additional animation options and methods are available.
  :::

  :::u-page-feature
  ---
  icon: i-simple-icons-typescript
  ---
  #title
  Typescript Support

  #description
  Native TS support has been provided with this library.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-mouse-pointer-click
  ---
  #title
  Easy to use

  #description
  Only a single component with all the props you need.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-feather
  to: /introduction/light-build
  ---
  #title
  Light build

  #description
  Import from `vue3-lottie/light` for a smaller bundle with no `eval` warning.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-pointer
  ---
  #title
  Events

  #description
  Listen for loop, frame and load events emitted by the animation.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-sparkles
  to: /ai/mcp
  ---
  #title
  AI-ready docs

  #description
  Connect your AI assistant to the built-in MCP server so it can look up props, events and methods while it codes.
  :::
::

::u-page-section{class="dark:bg-gradient-to-b from-neutral-950 to-neutral-900"}
  :::u-page-c-t-a
  ---
  links:
    - label: Get started
      to: '/introduction/installation'
      trailingIcon: i-lucide-arrow-right
    - label: See the examples
      to: '/examples'
      variant: subtle
      icon: i-lucide-eye
  title: Add a Lottie animation in minutes
  description: Install the package, drop in the component and you're done. Every prop is documented with a live demo.
  class: dark:bg-neutral-950
  ---

  :stars-bg
  :::
::
