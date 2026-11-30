<script setup>
defineProps({
  image: {
    type: Object,
    required: true,
  },
  // Só a foto do LCP recebe prioridade alta
  priority: {
    type: Boolean,
    default: false,
  },
  lazy: {
    type: Boolean,
    default: false,
  },
})

// 70vw no celular limita telas 3x ao arquivo de 828px; a foto fica atrás de um gradiente escuro
const SIZES = '(min-width: 768px) 75vw, 70vw'
</script>

<template>
  <picture>
    <source type="image/avif" :srcset="image.avif" :sizes="SIZES" />
    <source type="image/webp" :srcset="image.webp" :sizes="SIZES" />
    <img
      :loading="lazy ? 'lazy' : undefined"
      :fetchpriority="priority ? 'high' : undefined"
      :src="image.src"
      :width="image.width"
      :height="image.height"
      alt=""
      class="absolute inset-0 h-full w-full object-cover"
    />
  </picture>
</template>
