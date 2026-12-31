<script setup>
import DevStackIcon from '@/components/Dev/DevStackIcon.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

// Primeiro o caminho de um sistema (tela, regras, memória), depois o que dá suporte a ele
const AREAS = [
  {
    id: 'frontend',
    technologies: [
      'Vue.js',
      'Nuxt.js',
      'React',
      'Pinia',
      'Vite',
      'Tauri',
      'Chart.js',
      'Google Maps',
      'Deck.gl',
      'WordPress',
    ],
  },
  {
    id: 'backend',
    technologies: [
      'Node.js',
      'Express',
      'Prisma',
      'Laravel',
      'PHP',
      'Bun',
      'Deno',
      'WebSockets',
      'Pusher',
      'Java',
    ],
  },
  { id: 'databases', technologies: ['PostgreSQL', 'Supabase', 'MySQL', 'SQLite'] },
  { id: 'testing', technologies: ['Vitest', 'Jest', 'Cypress', 'Swagger'] },
  {
    id: 'design',
    technologies: ['Figma', 'Tailwind CSS', 'Vuetify', 'PrimeVue', 'Bootstrap', 'Storybook'],
  },
  {
    id: 'devops',
    technologies: ['Docker', 'GitLab CI', 'GitHub Actions', 'Git', 'GitHub', 'Railway', 'Linux'],
  },
  {
    id: 'core',
    technologies: ['JavaScript', 'TypeScript', 'Python', 'Rust', 'HTML5', 'Sass', 'WebAssembly'],
  },
  {
    id: 'aiTools',
    technologies: ['Cursor', 'Claude Code', 'Antigravity', 'OpenSpec', 'Codex', 'VSCode'],
  },
]
</script>

<template>
  <section-title id="stack-heading">{{ t('devStack.title') }}</section-title>
  <p class="mt-4 max-w-prose text-lg leading-relaxed text-pretty text-fg-muted">
    {{ t('devStack.subtitle') }}
  </p>

  <ul class="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-4 xl:gap-y-20">
    <li v-for="area in AREAS" :key="area.id">
      <dev-stack-icon :id="area.id" class="h-20 w-20 md:h-24 md:w-24" />
      <h3 class="mt-6 font-display text-2xl font-semibold text-balance text-fg">
        {{ t(`devStack.categories.${area.id}`) }}
      </h3>
      <p class="mt-2 max-w-prose text-lg leading-relaxed text-pretty text-fg/85">
        {{ t(`devStack.explanations.${area.id}`) }}
      </p>
      <p class="mt-3 max-w-prose text-base leading-relaxed text-pretty text-fg-muted">
        {{ area.technologies.join(', ') }}
      </p>
    </li>
  </ul>
</template>
