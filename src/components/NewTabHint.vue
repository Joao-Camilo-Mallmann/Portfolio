<script setup>
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <span class="sr-only">&nbsp;({{ t('a11y.newTab') }})</span>
</template>
