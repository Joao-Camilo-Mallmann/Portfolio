<script setup>
import DevContactFooter from '@/components/Dev/DevContactFooter.vue'
import DevHeroSection from '@/components/Dev/DevHeroSection.vue'
import DevProfileCard from '@/components/Dev/DevProfileCard.vue'
import DevProjectsSection from '@/components/Dev/DevProjectsSection.vue'
import DevStackSection from '@/components/Dev/DevStackSection.vue'
import HeaderCore from '@/components/HeaderCore.vue'
import { useI18n } from '@/composables/useI18n'
import { useSeoHead } from '@/composables/useSeoHead'

const { t } = useI18n()

// Mesma largura e mesma borda esquerda em toda a página
const CONTAINER = 'mx-auto max-w-7xl px-4 2xl:max-w-400 min-[137.5rem]:max-w-480'

useSeoHead({
  path: 'dev',
  title: () => t('dev.seoTitle'),
  description: () => t('dev.seoDescription'),
  keywords: () => t('dev.seoKeywords'),
  ogTitle: () => t('dev.ogTitle'),
  ogDescription: () => t('dev.ogDescription'),
  twitterTitle: () => t('dev.twitterTitle'),
  twitterDescription: () => t('dev.twitterDescription'),
})
</script>

<template>
  <main class="page-transition relative overflow-clip" role="main" :aria-label="t('dev.ariaLabel')">
    <header-core />

    <dev-hero-section :class="CONTAINER" />

    <!-- Projetos -->
    <section
      id="projects"
      v-motion-scroll-visible
      aria-labelledby="projects-heading"
      :class="[CONTAINER, 'mb-32 scroll-mt-24 xl:mb-48']"
      :delay="100"
    >
      <dev-projects-section />
    </section>

    <!-- Experiência & Formação -->
    <section
      id="about"
      aria-labelledby="about-heading"
      :class="[CONTAINER, 'mb-32 scroll-mt-24 xl:mb-48']"
    >
      <dev-profile-card />
    </section>

    <!-- Stack Tecnológico -->
    <section aria-labelledby="stack-heading" :class="[CONTAINER, 'mb-32 scroll-mt-24 xl:mb-40']">
      <dev-stack-section />
    </section>

    <!-- Fun text -->
    <p :class="[CONTAINER, 'mb-16 text-base text-fg-muted']" role="note">
      {{ t('dev.funKonamiHint') }}
      <span class="mt-1 block text-sm">{{ t('dev.funPS') }}</span>
    </p>

    <dev-contact-footer :container-class="CONTAINER" />
  </main>
</template>
