<script setup lang="ts">
// Endless right-to-left slider. Pauses on hover, touch and keyboard focus.
withDefaults(defineProps<{ seconds?: number }>(), { seconds: 36 })
</script>

<template>
  <div class="marquee" tabindex="0" :style="{ '--speed': `${seconds}s` }">
    <div class="marquee__group"><slot /></div>
    <div class="marquee__group marquee__clone" aria-hidden="true" :inert="true"><slot /></div>
  </div>
</template>

<style scoped>
.marquee { display: flex; gap: 1.25rem; overflow: hidden; padding-block: 0.5rem; }
.marquee__group {
  display: flex; flex: 0 0 auto; min-width: 100%; justify-content: space-around; gap: 1.25rem;
  animation: slide var(--speed) linear infinite;
}
.marquee__group > :deep(*) { width: min(340px, 80vw); flex: 0 0 auto; margin: 0; }
.marquee:is(:hover, :focus-within, :active) .marquee__group { animation-play-state: paused; }
@keyframes slide { to { transform: translateX(calc(-100% - 1.25rem)); } }
@media (prefers-reduced-motion: reduce) {
  .marquee { overflow-x: auto; }
  .marquee__group { animation: none; min-width: 0; }
  .marquee__clone { display: none; }
}
</style>
