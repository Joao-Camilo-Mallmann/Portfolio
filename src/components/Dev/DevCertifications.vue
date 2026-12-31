<script setup>
import { useI18n } from '@/composables/useI18n'
import { vendorCertifications } from '@/data/certifications'

const { t } = useI18n()

// '2026-10' -> '2026.10'
const formatDate = (date) => date.replace('-', '.')
</script>

<template>
  <div id="certifications" class="scroll-mt-28">
    <h3 class="font-display text-3xl font-medium tracking-tight text-fg md:text-4xl">
      {{ t('devCerts.title') }}
    </h3>

    <ul class="mt-8 grid gap-6 md:grid-cols-2 2xl:grid-cols-4">
      <li v-for="cert in vendorCertifications" :key="cert.id">
        <a
          :href="cert.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${cert.title}, ${cert.issuer}. ${t('devCerts.verify')} (${t('a11y.newTab')})`"
          class="group flex h-full items-center gap-6 rounded-2xl border border-white/10 bg-surface-100 p-6 transition-colors duration-200 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <img
            :src="cert.badge"
            alt=""
            width="112"
            height="112"
            loading="lazy"
            decoding="async"
            class="h-20 w-20 shrink-0 sm:h-28 sm:w-28 2xl:h-24 2xl:w-24 object-contain"
          />
          <span class="min-w-0">
            <span
              class="block text-xl leading-snug font-semibold text-balance text-fg transition-colors duration-200 group-hover:text-primary"
            >
              {{ cert.title }}
            </span>
            <span class="mt-1 flex gap-3 text-base text-fg-muted">
              <span>{{ cert.issuer }}</span>
              <span class="tabular-nums">{{ formatDate(cert.date) }}</span>
            </span>
            <span class="mt-2 inline-flex items-center gap-2 text-base text-primary">
              <i class="pi pi-external-link text-sm" aria-hidden="true"></i>
              {{ t('devCerts.verify') }}
            </span>
          </span>
        </a>
      </li>
    </ul>
  </div>
</template>
