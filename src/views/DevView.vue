<script setup>
import DevHeroSection from '@/components/Dev/DevHeroSection.vue'
import DevProfileCard from '@/components/Dev/DevProfileCard.vue'
import DevProjectsSection from '@/components/Dev/DevProjectsSection.vue'
import DevStackSection from '@/components/Dev/DevStackSection.vue'
import PageLayout from '@/components/PageLayout.vue'
import { useI18n } from '@/composables/useI18n'
import { useSeoHead } from '@/composables/useSeoHead'

const { t } = useI18n()

// Largura máxima da página. Projetos e certificados ocupam tudo; o texto fica mais estreito,
// para a página respirar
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
  <page-layout :label="t('dev.ariaLabel')">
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
      v-motion-scroll-visible
      aria-labelledby="about-heading"
      :class="[CONTAINER, 'mb-32 scroll-mt-24 xl:mb-48']"
    >
      <dev-profile-card />
    </section>

    <!-- Stack Tecnológico -->
    <section
      v-motion-scroll-visible
      aria-labelledby="stack-heading"
      class="mx-auto mb-32 max-w-7xl scroll-mt-24 px-4 xl:mb-40"
    >
      <dev-stack-section />
    </section>

    <!-- Fun text -->
    <p
      class="mx-auto mb-16 max-w-3xl px-4 text-center text-base text-pretty text-fg-muted"
      role="note"
    >
      {{ t('dev.funKonamiHint') }}
      <span class="mt-1 block text-sm">{{ t('dev.funPS') }}</span>
    </p>
  </page-layout>
</template>
