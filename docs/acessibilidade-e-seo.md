---
description: Regras de acessibilidade, performance e SEO do projeto
---

# 4. Acessibilidade e SEO

## Acessibilidade e Performance

- Inclua sempre atributo `alt` em imagens.
- Use `loading="lazy"` em imagens fora da primeira viewport.
- Para imagens e recursos externos, preveja fallback de erro quando aplicavel.
- Em links externos, use `rel="noopener noreferrer"`.
- Respeite `prefers-reduced-motion: reduce` em animacoes e transicoes.
- Garanta area minima de clique de 40x40px para elementos interativos.
- Preserve navegacao por teclado com estados visiveis de `:focus-visible`.
- Toda página usa `PageLayout.vue`, que já traz o atalho "Pular para o conteúdo", o cabeçalho, o `<main>` e o rodapé. Não monte essa estrutura à mão.
- Tudo que se clica é `<a>`, `<router-link>` ou `<button>`. Nunca use `@click` em `div` ou `span`.
- Ícone e desenho decorativo levam `aria-hidden="true"`; imagem decorativa leva `alt=""`.
- Link que abre em nova aba avisa o leitor de tela com `NewTabHint.vue` (o `BaseButton.vue` já faz isso).
- Menus e janelas fecham com Esc e devolvem o foco ao botão que os abriu.
- Contraste mínimo de texto: 4,5:1. Não use `text-fg-muted` com opacidade reduzida.
- Não passe `behavior: 'smooth'` em JavaScript: o CSS já cuida da rolagem e respeita quem pede menos movimento.
- Antes de publicar, rode o axe em todas as páginas e percorra o site só com o teclado.

## SEO

- Use `useHead` (`@unhead/vue`) nas views para SEO dinamico.
- Mantenha `title`, `description`, `keywords`, Open Graph e Twitter Cards atualizados por rota.
- Defina `canonical` por pagina quando aplicavel.
- Garanta favicon acessivel na raiz para build final.
- Mantenha `robots.txt` e `sitemap.xml` coerentes com as rotas publicas.
- Para crawlers sem JS, mantenha o output prerenderizado/SSG correto.
