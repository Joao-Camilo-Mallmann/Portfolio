<script setup>
// Título padrão de seção
defineProps({
  id: { type: String, default: undefined },
  size: { type: String, default: 'md' },
})

const SIZES = {
  md: 'text-4xl md:text-6xl',
  lg: 'text-4xl md:text-7xl',
}
</script>

<template>
  <h2
    :id="id"
    class="font-display font-semibold tracking-tight text-balance text-fg"
    :class="SIZES[size]"
  >
    <slot />
  </h2>
</template>
