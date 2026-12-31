<script setup>
// Ícones de traço branco com um único detalhe na cor primária da página
defineProps({
  id: { type: String, required: true },
})

const ICONS = {
  // Janela do navegador e o cursor
  frontend: {
    base: 'M41 25V11a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h16M3 16h38',
    accent: 'M27 25l18 7-8 3-3 8z',
  },
  // Servidores e as luzes de funcionamento
  backend: {
    base: 'M7 6h34a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM7 27h34a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zM24 13.5h12M24 34.5h12',
    accent: 'M12 13.5h3M12 34.5h3',
  },
  // Cilindro de dados e a camada guardada
  databases: {
    base: 'M8 11c0-3.5 7-6 16-6s16 2.5 16 6-7 6-16 6-16-2.5-16-6zM8 11v26c0 3.5 7 6 16 6s16-2.5 16-6V11',
    accent: 'M8 24c0 3.5 7 6 16 6s16-2.5 16-6',
  },
  // Prancheta conferida
  testing: {
    base: 'M17 8h-5a4 4 0 0 0-4 4v27a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V12a4 4 0 0 0-4-4h-5M17 5h14v7H17z',
    accent: 'M16 27l6 6 11-12',
  },
  // Formas básicas que se repetem
  design: {
    base: 'M5 5h16v16H5zM5 27h16v16H5zM27 27h16v16H27z',
    accent: 'M43 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  },
  // Nuvem recebendo o código
  devops: {
    base: 'M16 36h-3a9 9 0 0 1-1-17.9A12 12 0 0 1 35 16a10 10 0 0 1 0 20h-3',
    accent: 'M24 43V24M17 31l7-7 7 7',
  },
  // Sinais de código
  core: { base: 'M14 13L3 24l11 11M34 13l11 11-11 11', accent: 'M28 8l-8 32' },
  // Terminal onde o código é escrito
  aiTools: {
    base: 'M7 7h34a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4zM24 31h12',
    accent: 'M12 17l7 7-7 7',
  },
}
</script>

<template>
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="ICONS[id].base" class="stroke-fg" />
    <path :d="ICONS[id].accent" class="stroke-primary" stroke-width="3" />
  </svg>
</template>
