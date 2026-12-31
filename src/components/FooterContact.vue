<script setup>
import BaseButton from '@/components/BaseButton.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { useI18n } from '@/composables/useI18n'
import { useWhatsApp } from '@/composables/useWhatsApp'
import profile from '@/data/profile.generated.json'

// Rodapé único do site: a cor vem do tema da página (--color-primary)
const props = defineProps({
  // Na área de editor o WhatsApp é o canal principal de contato
  whatsapp: { type: Boolean, default: false },
})

const { t } = useI18n()
const { whatsappLink } = useWhatsApp()
const { links, email, fullName } = profile.identity
const currentYear = new Date().getFullYear()

const contacts = [
  ...(props.whatsapp
    ? [{ platform: 'whatsapp', icon: 'pi pi-whatsapp', url: whatsappLink('general') }]
    : []),
  { platform: 'email', icon: 'pi pi-envelope', url: `mailto:${email}` },
  { platform: 'linkedin', icon: 'pi pi-linkedin', url: links.linkedin },
  { platform: 'github', icon: 'pi pi-github', url: links.github },
  { platform: 'youtube', icon: 'pi pi-youtube', url: links.youtube },
  { platform: 'discord', icon: 'pi pi-discord', url: links.discord },
]
</script>

<template>
  <footer
    class="relative mt-24 border-t border-white/15 bg-bg bg-[radial-gradient(ellipse_110%_150%_at_10%_130%,color-mix(in_srgb,var(--color-primary)_18%,transparent),transparent_75%)] py-20 xl:py-32"
  >
    <div class="mx-auto max-w-6xl px-4 md:px-6">
      <section-title size="lg">{{ t('footer.title') }}</section-title>
      <p class="mt-4 max-w-prose text-lg leading-relaxed text-pretty text-fg">
        {{ t('footer.subtitle') }}
        <span class="font-semibold">{{ t('footer.ctaDefault') }}</span>
      </p>

      <ul class="mt-8 flex flex-wrap gap-3">
        <li
          v-for="(contact, index) in contacts"
          :key="contact.platform"
          class="flex-1 sm:flex-none"
        >
          <base-button
            :href="contact.url"
            :icon="contact.icon"
            :brand="contact.platform"
            :tone="index === 0 ? 'white' : 'neutral'"
            size="lg"
            class="w-full"
          >
            {{ t(`social.${contact.platform}`) }}
          </base-button>
        </li>
      </ul>

      <p class="mt-16 text-sm text-fg">&copy; {{ currentYear }} {{ fullName }}</p>
    </div>
  </footer>
</template>
