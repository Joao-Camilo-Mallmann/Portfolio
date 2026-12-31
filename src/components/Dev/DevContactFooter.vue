<script setup>
import { useI18n } from '@/composables/useI18n'
import profile from '@/data/profile.generated.json'

defineProps({
  containerClass: { type: String, required: true },
})

const { t } = useI18n()
const { links, email, fullName } = profile.identity
const currentYear = new Date().getFullYear()

const contacts = [
  { platform: 'email', icon: 'pi pi-envelope', url: `mailto:${email}` },
  { platform: 'linkedin', icon: 'pi pi-linkedin', url: links.linkedin },
  { platform: 'github', icon: 'pi pi-github', url: links.github },
  { platform: 'youtube', icon: 'pi pi-youtube', url: links.youtube },
  { platform: 'discord', icon: 'pi pi-discord', url: links.discord },
]
</script>

<template>
  <footer class="border-t border-white/10 bg-black/30 py-20 xl:py-28">
    <div :class="containerClass">
      <h2 class="font-display text-4xl font-medium tracking-tight text-balance text-fg md:text-6xl">
        {{ t('footer.title') }}
      </h2>
      <p class="mt-4 max-w-prose text-lg leading-relaxed text-pretty text-fg-muted">
        {{ t('footer.subtitle') }}
        <span class="font-semibold text-fg">{{ t('footer.ctaDefault') }}</span>
      </p>

      <ul class="mt-8 flex flex-wrap gap-3">
        <li v-for="contact in contacts" :key="contact.platform" class="flex-1 sm:flex-none">
          <a
            :href="contact.url"
            :target="contact.platform === 'email' ? undefined : '_blank'"
            rel="noopener noreferrer"
            class="flex min-h-14 items-center justify-center gap-2 rounded-xl border px-6 text-lg font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dev"
            :class="
              contact.platform === 'email'
                ? 'border-dev bg-dev text-obsidian hover:bg-dev/85'
                : 'border-border bg-surface-100 text-fg hover:border-dev/50 hover:text-dev'
            "
          >
            <i :class="contact.icon" class="text-xl" aria-hidden="true"></i>
            {{ t(`social.${contact.platform}`) }}
          </a>
        </li>
      </ul>

      <p class="mt-16 text-sm text-fg-muted">&copy; {{ currentYear }} {{ fullName }}</p>
    </div>
  </footer>
</template>
