<script setup>
import FooterContact from '@/components/FooterContact.vue'
import HeaderCore from '@/components/HeaderCore.vue'
import { useI18n } from '@/composables/useI18n'
import { onMounted, ref } from 'vue'

// Estrutura única de todas as páginas: atalho de teclado, cabeçalho, conteúdo e rodapé
defineProps({
  label: { type: String, required: true },
  whatsapp: { type: Boolean, default: false },
})

const { t } = useI18n()
const main = ref(null)

const focusMain = () => main.value?.focus({ preventScroll: true })

const skipToContent = () => {
  focusMain()
  window.scrollTo({ top: main.value.offsetTop })
}

// Ao trocar de página, o leitor de tela começa pelo conteúdo novo
onMounted(() => {
  if (window.history.state?.back) focusMain()
})
</script>

<template>
  <div class="page-transition relative min-h-screen overflow-clip">
    <a
      href="#conteudo"
      class="fixed top-3 left-3 z-100 -translate-y-24 rounded-xl bg-white px-5 py-3 font-semibold text-obsidian focus:translate-y-0"
      @click.prevent="skipToContent"
    >
      {{ t('a11y.skip') }}
    </a>

    <header-core />

    <main id="conteudo" ref="main" tabindex="-1" :aria-label="label" class="outline-none">
      <slot />
    </main>

    <footer-contact :whatsapp="whatsapp" />
  </div>
</template>
