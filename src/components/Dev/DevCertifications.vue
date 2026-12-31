<script setup>
import { useI18n } from '@/composables/useI18n'
import { vendorCertifications } from '@/data/certifications'

const { t } = useI18n()

// '2026-10' -> '2026.10'
const formatDate = (date) => date.replace('-', '.')
</script>

<template>
  <div id="certifications" class="grid scroll-mt-28 gap-x-8 gap-y-8 lg:grid-cols-12">
    <h3 class="text-lg font-semibold text-dev lg:col-span-4">{{ t('devCerts.title') }}</h3>

    <ul class="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:col-span-8">
      <li v-for="cert in vendorCertifications" :key="cert.id">
        <a
          :href="cert.url"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${cert.title}, ${cert.issuer}. ${t('devCerts.verify')}`"
          class="group flex items-start gap-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-dev"
        >
          <img
            :src="cert.badge"
            :alt="`${cert.title} badge`"
            width="80"
            height="80"
            loading="lazy"
            decoding="async"
            class="h-20 w-20 shrink-0 object-contain"
          />
          <span class="min-w-0">
            <span
              class="block text-xl leading-snug font-semibold text-balance text-fg transition-colors duration-200 group-hover:text-dev"
            >
              {{ cert.title }}
            </span>
            <span class="mt-1 flex gap-3 text-base text-fg-muted">
              <span>{{ cert.issuer }}</span>
              <span class="tabular-nums">{{ formatDate(cert.date) }}</span>
            </span>
            <span class="mt-2 inline-flex items-center gap-2 text-base text-dev">
              <i class="pi pi-external-link text-sm" aria-hidden="true"></i>
              {{ t('devCerts.verify') }}
            </span>
          </span>
        </a>
      </li>
    </ul>
  </div>
</template>
