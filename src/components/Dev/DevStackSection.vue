<script setup>
import { useI18n } from '@/composables/useI18n'
import { computed } from 'vue'

const { t } = useI18n()

const techCategories = computed(() => [
  {
    header: t('devStack.categories.core'),
    technologies: [
      {
        name: 'JavaScript',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      },
      {
        name: 'TypeScript',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
      },
      {
        name: 'Python',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
      },
      {
        name: 'Rust',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg',
        invert: true,
      },
      {
        name: 'HTML5',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      },
      {
        name: 'Sass',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg',
      },
      {
        name: 'WebAssembly',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wasm/wasm-original.svg',
      },
    ],
  },
  {
    header: t('devStack.categories.frontend'),
    technologies: [
      {
        name: 'Vue.js',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
      },
      {
        name: 'Nuxt.js',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg',
      },
      {
        name: 'React',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      },
      {
        name: 'Pinia',
        image: 'https://pinia.vuejs.org/logo.svg',
      },
      {
        name: 'Vite',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
      },
      {
        name: 'Tauri',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tauri/tauri-original.svg',
      },
      {
        name: 'Chart.js',
        image: 'https://cdn.simpleicons.org/chartdotjs',
      },
      {
        name: 'Google Maps',
        image: 'https://cdn.simpleicons.org/googlemaps',
      },
      {
        name: 'Deck.gl',
        icon: 'pi pi-map',
      },
      {
        name: 'WordPress',
        image: 'https://cdn.simpleicons.org/wordpress/white',
      },
    ],
  },
  {
    header: t('devStack.categories.backend'),
    technologies: [
      {
        name: 'Node.js',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      },
      {
        name: 'Express',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
        invert: true,
      },
      {
        name: 'Prisma',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
        invert: true,
      },
      {
        name: 'Laravel',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
      },
      {
        name: 'PHP',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
      },
      {
        name: 'Bun',
        image: 'https://bun.sh/logo.svg',
      },
      {
        name: 'Deno',
        image: 'https://cdn.simpleicons.org/deno/white',
      },
      {
        name: 'WebSockets',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg',
        invert: true,
      },
      {
        name: 'Pusher',
        image: 'https://cdn.simpleicons.org/pusher/white',
      },
      {
        name: 'Java',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      },
    ],
  },
  {
    header: t('devStack.categories.devops'),
    technologies: [
      {
        name: 'Docker',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      },
      {
        name: 'GitLab CI',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg',
      },
      {
        name: 'GitHub Actions',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg',
      },
      {
        name: 'Git',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
      },
      {
        name: 'GitHub',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
        invert: true,
      },
      {
        name: 'Railway',
        image: 'https://railway.app/brand/logo-light.png',
      },
      {
        name: 'Linux',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
      },
    ],
  },
  {
    header: t('devStack.categories.design'),
    technologies: [
      {
        name: 'Figma',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
      },
      {
        name: 'Tailwind CSS',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
      },
      {
        name: 'Vuetify',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuetify/vuetify-original.svg',
      },
      {
        name: 'PrimeVue',
        image: 'https://www.primefaces.org/wp-content/uploads/2019/12/primevue-logo.png',
      },
      {
        name: 'Bootstrap',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
      },
      {
        name: 'Storybook',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg',
      },
    ],
  },
  {
    header: t('devStack.categories.databases'),
    technologies: [
      {
        name: 'PostgreSQL',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'Supabase',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
      },
      {
        name: 'MySQL',
        image: 'https://cdn.simpleicons.org/mysql/white',
      },
      {
        name: 'SQLite',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg',
      },
    ],
  },
  {
    header: t('devStack.categories.testing'),
    technologies: [
      {
        name: 'Vitest',
        image: 'https://vitest.dev/logo.svg',
      },
      {
        name: 'Jest',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg',
      },
      {
        name: 'Cypress',
        image:
          'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cypressio/cypressio-original.svg',
      },
      {
        name: 'Swagger',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg',
      },
    ],
  },
  {
    header: t('devStack.categories.aiTools'),
    technologies: [
      {
        name: 'Cursor',
        image: 'https://cdn.simpleicons.org/cursor/white',
      },
      {
        name: 'Claude Code',
        image: 'https://cdn.simpleicons.org/claude',
      },
      {
        name: 'Antigravity',
        icon: 'pi pi-sparkles',
      },
      {
        name: 'OpenSpec',
        icon: 'pi pi-file-edit',
      },
      {
        name: 'Codex',
        image: 'https://openai.com/favicon.ico',
      },
      {
        name: 'VSCode',
        image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
      },
    ],
  },
])
</script>

<template>
  <div class="grid gap-x-8 gap-y-12 lg:grid-cols-12">
    <div class="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
      <h2
        id="stack-heading"
        class="font-display text-4xl font-medium tracking-tight text-balance text-fg md:text-6xl"
      >
        {{ t('devStack.title') }}
      </h2>
      <p class="mt-4 max-w-prose text-lg leading-relaxed text-pretty text-fg-muted">
        {{ t('devStack.subtitle') }}
      </p>
    </div>

    <div class="space-y-12 lg:col-span-8">
      <div v-for="category in techCategories" :key="category.header">
        <h3 class="mb-4 text-lg font-semibold text-dev">{{ category.header }}</h3>
        <ul class="flex flex-wrap gap-x-8 gap-y-4">
          <li
            v-for="tech in category.technologies"
            :key="tech.name"
            class="flex items-center gap-3 text-xl font-medium whitespace-nowrap text-fg md:text-2xl"
          >
            <img
              v-if="tech.image"
              :src="tech.image"
              alt=""
              width="28"
              height="28"
              loading="lazy"
              class="h-7 w-7 object-contain"
              :class="{ invert: tech.invert }"
              @error="(e) => (e.target.style.display = 'none')"
            />
            <i v-else :class="tech.icon" class="text-2xl text-fg-muted" aria-hidden="true"></i>
            {{ tech.name }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
