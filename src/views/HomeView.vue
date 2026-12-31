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
    <!-- Luzes de fundo nas duas cores do portfólio -->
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
