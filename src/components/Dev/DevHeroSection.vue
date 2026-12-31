<script setup>
import BaseButton from '@/components/BaseButton.vue'
import { useI18n } from '@/composables/useI18n'
import profile from '@/data/profile.generated.json'
import { onMounted, onUnmounted, ref } from 'vue'

const { t } = useI18n()

const FOCUS_AREAS = ['Vue 3 & React', 'Node.js & TS', 'Postgres & Docker', 'REST APIs & Cloud']

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

// Principais tecnologias em volta do anel azul: ângulo em graus (0 = direita, -90 = topo)
// e raio em % da largura do quadro. A parte de baixo fica livre por causa do corpo no retrato.
const ORBIT = [
  { name: 'Vue.js', icon: 'vuejs/vuejs-original', angle: -142, radius: 41, main: true },
  { name: 'React', icon: 'react/react-original', angle: -38, radius: 41, main: true },
  {
    name: 'TypeScript',
    icon: 'typescript/typescript-original',
    angle: -172,
    radius: 41,
    main: true,
  },
  { name: 'Node.js', icon: 'nodejs/nodejs-original', angle: -8, radius: 41, main: true },
  { name: 'Nuxt', icon: 'nuxtjs/nuxtjs-original', angle: -117, radius: 48 },
  { name: 'JavaScript', icon: 'javascript/javascript-original', angle: -63, radius: 48 },
  { name: 'Laravel', icon: 'laravel/laravel-original', angle: -157, radius: 31 },
  { name: 'Tailwind CSS', icon: 'tailwindcss/tailwindcss-original', angle: -23, radius: 31 },
  { name: 'Docker', icon: 'docker/docker-original', angle: 160, radius: 45 },
  { name: 'PostgreSQL', icon: 'postgresql/postgresql-original', angle: 20, radius: 45 },
].map((tech) => {
  const rad = (tech.angle * Math.PI) / 180
  return {
    ...tech,
    src: `${DEVICON}/${tech.icon}.svg`,
    style: {
      left: `${(50 + tech.radius * Math.cos(rad)).toFixed(2)}%`,
      top: `${(50 + tech.radius * Math.sin(rad)).toFixed(2)}%`,
    },
  }
})

const scrollToProjects = () => {
  document.getElementById('projects')?.scrollIntoView()
}

// Parallax leve das camadas de fundo
const mouseX = ref(0)
const mouseY = ref(0)
let frameId = null

const handleMouseMove = ({ clientX, clientY }) => {
  if (frameId) return
  frameId = window.requestAnimationFrame(() => {
    mouseX.value = (clientX - window.innerWidth / 2) / 30
    mouseY.value = (clientY - window.innerHeight / 2) / 30
    frameId = null
  })
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  if (frameId) window.cancelAnimationFrame(frameId)
})
</script>

<template>
  <section
    class="relative grid items-center gap-10 pt-28 pb-20 lg:min-h-[92vh] lg:grid-cols-12 lg:gap-8 lg:pb-28"
  >
    <!-- Fundo: trechos de código, de ponta a ponta da tela -->
    <div
      class="hero-backdrop pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="absolute inset-0 transition-transform duration-300 ease-out"
        :style="{ transform: `translate3d(${mouseX * 0.4}px, ${mouseY * 0.4}px, 0)` }"
      >
        <!-- Code snippets floating around -->
        <div
          class="absolute left-[44%] top-[34%] font-mono text-xs text-primary/40 select-none hidden lg:block"
        >
          <pre class="leading-relaxed">
import { ref } from 'vue'
const scanning = ref(true)
while (scanning) {
  analyzeCode()
}
          </pre>
        </div>

        <div
          class="absolute right-[2%] bottom-[14%] font-mono text-xs text-cyan-glow/40 select-none hidden xl:block"
        >
          <pre class="leading-relaxed text-right">
&lt;template&gt;
  &lt;div class="hologram"&gt;
    &lt;canvas ref="grid" /&gt;
  &lt;/div&gt;
&lt;/template&gt;
          </pre>
        </div>
      </div>
    </div>

    <div
      v-motion
      :initial="{ opacity: 0, x: -30 }"
      :enter="{
        opacity: 1,
        x: 0,
        transition: { delay: 100, duration: 700, ease: [0.16, 1, 0.3, 1] },
      }"
      class="relative z-10 lg:col-span-7"
    >
      <h1 class="font-display text-fg">
        <span class="mb-3 block text-lg font-medium text-primary md:text-2xl" lang="en"
          >HEY, I'M</span
        >
        <span
          class="text-brushed-metal block pb-[0.08em] font-sans text-[clamp(3.75rem,18vw,8rem)] leading-[0.9] font-extrabold tracking-normal lg:text-[clamp(7rem,11vw,14rem)]"
        >
          {{ t('dev.heroName') }}
        </span>
      </h1>

      <p class="mt-6 font-display text-2xl font-medium text-fg md:text-4xl">
        {{ t('devProfile.role') }}
      </p>

      <p class="mt-4 max-w-prose text-base leading-relaxed text-pretty text-fg-muted md:text-xl">
        {{ t('devProfile.description') }}
      </p>

      <p class="mt-4 text-base text-fg md:text-lg">{{ FOCUS_AREAS.join(', ') }}</p>

      <div class="mt-8 flex flex-wrap gap-3">
        <base-button
          tone="primary"
          size="lg"
          icon="pi pi-folder"
          class="flex-1 sm:flex-none"
          @click="scrollToProjects"
        >
          {{ t('dev.ctaProjects') }}
        </base-button>
        <base-button
          :href="profile.identity.links.github"
          size="lg"
          icon="pi pi-github"
          class="flex-1 sm:flex-none"
        >
          {{ t('dev.ctaGithub') }}
        </base-button>
      </div>
    </div>

    <!-- Retrato: brilho, anéis azuis e tecnologias atrás da foto -->
    <div
      class="relative mx-auto w-56 max-lg:order-first sm:w-80 lg:col-span-5 lg:w-full lg:self-end"
    >
      <div
        class="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
        :style="{ transform: `translate3d(${mouseX * 0.6}px, ${mouseY * 0.6}px, 0)` }"
        aria-hidden="true"
      >
        <div
          class="absolute top-1/2 left-1/2 aspect-square w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary opacity-50 blur-[60px] lg:blur-[120px]"
        ></div>
        <div
          class="absolute top-1/2 left-1/2 aspect-square w-[130%] -translate-x-1/2 -translate-y-1/2 lg:w-[112%] 2xl:w-[125%]"
        >
          <svg class="h-full w-full fill-none stroke-primary" viewBox="0 0 100 100">
            <g class="animate-spin-slow origin-center">
              <circle
                cx="50"
                cy="50"
                r="48"
                stroke-dasharray="1 5"
                stroke-width="0.3"
                opacity="0.6"
              />
            </g>
            <g class="animate-spin-reverse origin-center">
              <circle cx="50" cy="50" r="41" stroke-dasharray="14 5 3 5" stroke-width="0.7" />
            </g>
            <g class="animate-spin-slow origin-center">
              <circle
                cx="50"
                cy="50"
                r="31"
                stroke-dasharray="1 3"
                stroke-width="0.4"
                opacity="0.6"
              />
            </g>
          </svg>
          <div
            v-for="(tech, index) in ORBIT"
            :key="tech.name"
            class="absolute -translate-x-1/2 -translate-y-1/2"
            :class="tech.main ? 'w-[9%]' : 'w-[6.5%]'"
            :style="tech.style"
          >
            <img
              :src="tech.src"
              alt=""
              width="64"
              height="64"
              class="orbit-icon aspect-square w-full object-contain"
              :class="index % 2 ? 'animate-float-slow-1' : 'animate-float-mid-2'"
            />
          </div>
        </div>
      </div>
      <img
        v-motion
        src="/img/me.webp"
        alt="João Camilo Mallmann"
        width="1200"
        height="800"
        fetchpriority="high"
        class="hero-portrait relative h-60 w-full object-cover object-top select-none sm:h-88 lg:h-[min(78vh,56rem)]"
        :initial="{ opacity: 0 }"
        :enter="{ opacity: 1, transition: { delay: 250, duration: 800 } }"
      />
    </div>
  </section>
</template>

<style scoped>
.hero-portrait {
  filter: grayscale(1) contrast(1.25) brightness(1.2);
  mask-image:
    linear-gradient(to bottom, #000 70%, transparent 96%),
    linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
  mask-composite: intersect;
  mask-repeat: no-repeat;
  /* Evita uma linha de 1px que vaza na borda da máscara */
  clip-path: inset(0 0 4px);
}

/* Brushed Metal typography for João Camilo */
.text-brushed-metal {
  background: linear-gradient(
    135deg,
    #ffffff 0%,
    #e2e8f0 25%,
    #cbd5e1 45%,
    #94a3b8 55%,
    #cbd5e1 65%,
    #ffffff 100%
  );
  background-image:
    repeating-linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.08) 0px,
      rgba(255, 255, 255, 0.08) 1px,
      transparent 1px,
      transparent 3px
    ),
    linear-gradient(
      135deg,
      #ffffff 0%,
      #e2e8f0 25%,
      #cbd5e1 45%,
      #94a3b8 55%,
      #cbd5e1 65%,
      #ffffff 100%
    );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  /* Lateral escura em camadas para dar volume, mais o brilho azul */
  filter: drop-shadow(0 0.012em 0 #7c8ba1) drop-shadow(0 0.012em 0 #475569)
    drop-shadow(0 0.014em 0 #1e293b)
    drop-shadow(0 0 20px color-mix(in srgb, var(--color-primary) 35%, transparent));
}

.orbit-icon {
  filter: drop-shadow(0 0 14px color-mix(in srgb, var(--color-primary) 45%, transparent));
}

.hero-backdrop {
  mask-image: linear-gradient(to bottom, #000 80%, transparent);
}

/* Hologram animations */
.animate-spin-slow {
  animation: spin 30s linear infinite;
}
.animate-spin-reverse {
  animation: spin-reverse 25s linear infinite;
}
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
@keyframes spin-reverse {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}

/* Floating particles */
.animate-float-slow-1 {
  animation: float-slow-1 8s ease-in-out infinite;
}
@keyframes float-slow-1 {
  0%,
  100% {
    transform: translateY(0) rotate(12deg);
  }
  50% {
    transform: translateY(-8px) rotate(17deg);
  }
}

.animate-float-mid-2 {
  animation: float-mid-2 9s ease-in-out infinite;
}
@keyframes float-mid-2 {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(10px) rotate(-10deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animate-spin-slow,
  .animate-spin-reverse,
  .animate-float-slow-1,
  .animate-float-mid-2 {
    animation: none;
  }
}
</style>
