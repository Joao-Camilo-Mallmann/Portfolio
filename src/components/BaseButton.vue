<script setup>
import NewTabHint from '@/components/NewTabHint.vue'
import { computed } from 'vue'

// Botão padrão do site. Com `href` vira link; sem `href` é um <button>.
const props = defineProps({
  href: { type: String, default: undefined },
  icon: { type: String, default: undefined },
  // 'primary' usa a cor da página; 'white' e 'neutral' são os de apoio
  tone: { type: String, default: 'neutral' },
  size: { type: String, default: 'md' },
  // Token de marca (ex.: 'linkedin') para colorir o botão ao passar o mouse
  brand: { type: String, default: undefined },
})

const TONES = {
  primary: { base: 'border-primary bg-primary text-obsidian', hover: 'hover:bg-primary/85' },
  white: { base: 'border-white bg-white text-obsidian', hover: 'hover:bg-white/85' },
  neutral: {
    base: 'border-white/10 bg-surface-100 text-fg',
    hover: 'hover:border-primary/50 hover:text-primary',
  },
}

const SIZES = {
  md: 'min-h-12 px-4 py-3 text-base',
  lg: 'min-h-14 px-6 text-lg',
}

const BRAND_HOVER = 'hover:border-(--brand) hover:bg-(--brand) hover:text-(--on-brand)'

const brandStyle = computed(
  () =>
    props.brand && {
      '--brand': `var(--brand-${props.brand})`,
      '--on-brand': `var(--on-brand-${props.brand}, white)`,
    },
)

const isExternal = computed(() => props.href && !props.href.startsWith('mailto:'))

const linkAttrs = computed(() => {
  if (!props.href) return { type: 'button' }
  return {
    href: props.href,
    ...(isExternal.value && { target: '_blank', rel: 'noopener noreferrer' }),
  }
})
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    v-bind="linkAttrs"
    :style="brandStyle"
    class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border font-semibold whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.96]"
    :class="[TONES[tone].base, SIZES[size], brand ? BRAND_HOVER : TONES[tone].hover]"
  >
    <i v-if="icon" :class="icon" class="text-xl" aria-hidden="true"></i>
    <span><slot /><new-tab-hint v-if="isExternal" /></span>
  </component>
</template>
