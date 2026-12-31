<script setup>
import DevStackIcon from '@/components/Dev/DevStackIcon.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

const devicon = (name, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`
const simpleIcon = (path) => `https://cdn.simpleicons.org/${path}`

// Primeiro o caminho de um sistema (tela, regras, memória), depois o que dá suporte a ele
const AREAS = [
  {
    id: 'frontend',
    technologies: [
      { name: 'Vue.js', image: devicon('vuejs') },
      { name: 'Nuxt.js', image: devicon('nuxtjs') },
      { name: 'React', image: devicon('react') },
      { name: 'Pinia', image: 'https://pinia.vuejs.org/logo.svg' },
      { name: 'Vite', image: devicon('vitejs') },
      { name: 'Tauri', image: devicon('tauri') },
      { name: 'Chart.js', image: simpleIcon('chartdotjs') },
      { name: 'Google Maps', image: simpleIcon('googlemaps') },
      { name: 'Deck.gl', icon: 'pi pi-map' },
      { name: 'WordPress', image: simpleIcon('wordpress/white') },
    ],
  },
  {
    id: 'backend',
    technologies: [
      { name: 'Node.js', image: devicon('nodejs') },
      { name: 'Express', image: devicon('express'), invert: true },
      { name: 'Prisma', image: devicon('prisma'), invert: true },
      { name: 'Laravel', image: devicon('laravel') },
      { name: 'PHP', image: devicon('php') },
      { name: 'Bun', image: 'https://bun.sh/logo.svg' },
      { name: 'Deno', image: simpleIcon('deno/white') },
      { name: 'WebSockets', image: devicon('socketio'), invert: true },
      { name: 'Pusher', image: simpleIcon('pusher/white') },
      { name: 'Java', image: devicon('java') },
    ],
  },
  {
    id: 'databases',
    technologies: [
      { name: 'PostgreSQL', image: devicon('postgresql') },
      { name: 'Supabase', image: devicon('supabase') },
      { name: 'MySQL', image: simpleIcon('mysql/white') },
      { name: 'SQLite', image: devicon('sqlite') },
    ],
  },
  {
    id: 'testing',
    technologies: [
      { name: 'Vitest', image: 'https://vitest.dev/logo.svg' },
      { name: 'Jest', image: devicon('jest', 'plain') },
      { name: 'Cypress', image: devicon('cypressio') },
      { name: 'Swagger', image: devicon('swagger') },
    ],
  },
  {
    id: 'design',
    technologies: [
      { name: 'Figma', image: devicon('figma') },
      { name: 'Tailwind CSS', image: devicon('tailwindcss') },
      { name: 'Vuetify', image: devicon('vuetify') },
      {
        name: 'PrimeVue',
        image: 'https://www.primefaces.org/wp-content/uploads/2019/12/primevue-logo.png',
      },
      { name: 'Bootstrap', image: devicon('bootstrap') },
      { name: 'Storybook', image: devicon('storybook') },
    ],
  },
  {
    id: 'devops',
    technologies: [
      { name: 'Docker', image: devicon('docker') },
      { name: 'GitLab CI', image: devicon('gitlab') },
      { name: 'GitHub Actions', image: devicon('githubactions') },
      { name: 'Git', image: devicon('git') },
      { name: 'GitHub', image: devicon('github'), invert: true },
      { name: 'Railway', image: 'https://railway.app/brand/logo-light.png' },
      { name: 'Linux', image: devicon('linux') },
    ],
  },
  {
    id: 'core',
    technologies: [
      { name: 'JavaScript', image: devicon('javascript') },
      { name: 'TypeScript', image: devicon('typescript') },
      { name: 'Python', image: devicon('python') },
      { name: 'Rust', image: devicon('rust'), invert: true },
      { name: 'HTML5', image: devicon('html5') },
      { name: 'Sass', image: devicon('sass') },
      { name: 'WebAssembly', image: devicon('wasm') },
    ],
  },
  {
    id: 'aiTools',
    technologies: [
      { name: 'Cursor', image: simpleIcon('cursor/white') },
      { name: 'Claude Code', image: simpleIcon('claude') },
      { name: 'Antigravity', icon: 'pi pi-code' },
      { name: 'OpenSpec', icon: 'pi pi-file-edit' },
      { name: 'Codex', image: 'https://openai.com/favicon.ico' },
      { name: 'VSCode', image: devicon('vscode') },
    ],
  },
]
</script>

<template>
  <header class="mx-auto max-w-3xl text-center">
    <section-title id="stack-heading">{{ t('devStack.title') }}</section-title>
    <p class="mt-4 text-lg leading-relaxed text-pretty text-fg-muted">
      {{ t('devStack.subtitle') }}
    </p>
  </header>

  <ul class="mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2 xl:grid-cols-4 xl:gap-y-20">
    <li v-for="area in AREAS" :key="area.id">
      <dev-stack-icon :id="area.id" class="h-20 w-20 md:h-24 md:w-24" />
      <h3 class="mt-6 font-display text-2xl font-semibold text-balance text-fg">
        {{ t(`devStack.categories.${area.id}`) }}
      </h3>
      <p class="mt-2 max-w-prose text-lg leading-relaxed text-pretty text-fg/85">
        {{ t(`devStack.explanations.${area.id}`) }}
      </p>
      <ul class="mt-5 flex flex-wrap gap-x-5 gap-y-3">
        <li
          v-for="tech in area.technologies"
          :key="tech.name"
          class="flex items-center gap-2 text-base whitespace-nowrap text-fg"
        >
          <img
            v-if="tech.image"
            :src="tech.image"
            alt=""
            width="24"
            height="24"
            loading="lazy"
            class="h-6 w-6 object-contain"
            :class="{ invert: tech.invert }"
            @error="(e) => (e.target.style.display = 'none')"
          />
          <i v-else :class="tech.icon" class="text-xl text-fg-muted" aria-hidden="true"></i>
          {{ tech.name }}
        </li>
      </ul>
    </li>
  </ul>
</template>
