// English Translations
// Importa e unifica traduções contextuais das subpastas
import enDev from './dev/en.js'
import enEditor from './editor/en.js'
import enHome from './home/en.js'
import enSecret from './secret/en.js'

export default {
  // Seções compartilhadas (footer, social, seo, header, loading)
  footer: {
    title: "Let's Work Together?",
    subtitle: "I'm always open to new projects and collaborations.",
    ctaDefault: 'Get in touch with me!',
  },

  social: {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    youtube: 'YouTube',
    whatsapp: 'WhatsApp',
    email: 'Email',
    curriculo: 'Resume',
    discord: 'Discord',
  },

  seo: {
    homeTitle: 'João Camilo Mallmann | Frontend Developer Vue.js & Video Editor',
    homeDescription:
      'João Camilo Mallmann Portfolio - Frontend Developer specializing in Vue.js/JavaScript and Professional Video Editor with Adobe Premiere Pro and After Effects.',
    homeKeywords:
      'João Camilo Mallmann, frontend developer, Vue.js, JavaScript, video editor, Adobe Premiere Pro, portfolio, freelancer Brazil',
    ogTitle: 'João Camilo Mallmann | Frontend Developer & Video Editor',
    ogDescription:
      'Professional portfolio: Web development with Vue.js and audiovisual editing with Adobe Creative Suite.',
    twitterTitle: 'João Camilo Mallmann | Frontend Developer & Video Editor',
    twitterDescription: 'Professional portfolio: Frontend Developer and Video Editor.',
  },

  a11y: {
    skip: 'Skip to content',
    newTab: 'opens in a new tab',
    mainNav: 'Main navigation',
    closeMenu: 'Close navigation menu',
  },

  header: {
    menu: 'Open navigation menu',
    home: 'Home',
    dev: 'Dev',
    editor: 'Editor',
    developer: 'Developer',
    videoEditor: 'Video Editor',
  },

  loading: 'Loading experience...',

  // Seções contextuais (importadas das subpastas)
  ...enHome,
  ...enDev,
  ...enEditor,
  ...enSecret,
}
