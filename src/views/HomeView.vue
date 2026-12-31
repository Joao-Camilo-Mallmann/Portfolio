<script setup>
import BackgroundLights from '@/components/Dev/BackgroundLights.vue'
import PageLayout from '@/components/PageLayout.vue'
import HeroSection from '@/components/Home/HeroSection.vue'
import HomeAboutSection from '@/components/Home/HomeAboutSection.vue'
import HomeContactSection from '@/components/Home/HomeContactSection.vue'
import { useI18n } from '@/composables/useI18n'
import { useSeoHead } from '@/composables/useSeoHead'

const { t } = useI18n()

useSeoHead({
  theme: 'home',
  path: '',
  title: () => t('seo.homeTitle'),
  description: () => t('seo.homeDescription'),
  keywords: () => t('seo.homeKeywords'),
  ogTitle: () => t('seo.ogTitle'),
  ogDescription: () => t('seo.ogDescription'),
  twitterTitle: () => t('seo.twitterTitle'),
  twitterDescription: () => t('seo.twitterDescription'),
})
</script>

<template>
  <page-layout :label="t('home.ariaLabel')">
    <!-- Banner: luz azul no lado Dev e laranja no lado Editor, sempre no mesmo lugar -->
    <div
      class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-svh bg-[radial-gradient(ellipse_55%_60%_at_8%_12%,color-mix(in_srgb,var(--color-dev)_26%,transparent),transparent),radial-gradient(ellipse_55%_60%_at_92%_12%,color-mix(in_srgb,var(--color-editor)_22%,transparent),transparent)]"
      aria-hidden="true"
    ></div>

    <!-- Luzes soltas pelo resto da página, nas duas cores do portfólio -->
    <template v-for="i in 6" :key="`dev-light-${i}`">
      <background-lights color="var(--color-dev)" />
    </template>
    <template v-for="i in 6" :key="`editor-light-${i}`">
      <background-lights color="var(--color-editor)" />
    </template>

    <hero-section />

    <home-about-section />

    <home-contact-section />
  </page-layout>
</template>
