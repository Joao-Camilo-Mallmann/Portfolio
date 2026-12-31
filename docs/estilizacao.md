---
description: Regras de estilização com Tailwind CSS v4 e sistema de cores semântico
---

# 2. Estilização

- A estilização é feita primariamente com Tailwind CSS v4.
- **Preferência por Tailwind:** Priorize sempre classes utilitárias do Tailwind no template. Use `<style scoped>` apenas quando o Tailwind não resolver bem o caso.
- O projeto não depende de `tailwind.config.js`.
- **Regra principal:** os tokens globais vivem em `src/assets/main.css` via `@theme`. Não crie utilitários customizados para sombra, borda ou superfície quando Tailwind já oferecer equivalente.
- Prefira classes nativas como `shadow-sm`, `shadow-lg`, `ring-1`, `ring-inset`, `border`, `border-border`, e `text-fg-muted`.
- Evite estilos globais fora de `main.css`.
- Evite usar `<style>` sem `scoped` em componentes para não vazar estilos.

## Cores - Sistema Semântico (Tailwind v4)

- **OBRIGATÓRIO:** Use APENAS classes semânticas de cores, nunca valores hex diretamente no código.
- As cores primárias são definidas no `main.css` usando a diretiva `@theme` do Tailwind CSS v4:
  - `--color-dev: #4d91ea` (azul para portfólio de Desenvolvedor)
  - `--color-editor: #eaa64d` (laranja para portfólio de Editor)
  - `--color-obsidian: #07080a` (cor de fundo brushed obsidian)
  - `--color-magenta: #d946ef` (acentos de telemetria cyberpunk)
  - `--color-cyan-glow: #06b6d4` (linhas e anéis de projeção holográfica)
- **IMPORTANTE:** Não existe mais o arquivo `tailwind.config.js` - toda configuração é feita via CSS usando `@theme`

### Cor Primária da Página (OBRIGATÓRIO)

- Cada página tem **uma** cor primária: `--color-primary`. Ela é azul por padrão e laranja na área de editor.
- O tema é definido na view, uma única vez: `useSeoHead({ theme: 'editor', ... })`. Isso coloca `data-theme` no `<html>` e troca a cor de tudo, inclusive do rodapé.
- A Home usa `theme: 'home'`: a primária continua azul e `--color-secondary` vira laranja, para o rodapé mostrar as duas luzes. Nas outras páginas a segunda cor é transparente.
- **Em componentes, use sempre `primary`:** `text-primary`, `bg-primary/20`, `border-primary`, `var(--color-primary)`. Assim o mesmo componente serve para qualquer página.
- Use `dev` e `editor` diretamente **só quando as duas áreas aparecem juntas** (menu do `HeaderCore.vue` e página Home).
- Não crie `props` de cor para repassar a cor da página, nem duplique um componente só para mudar a cor.
- Cores das redes sociais ficam em `main.css` (`--brand-linkedin`, `--brand-github`...) e são usadas pelo `BaseButton.vue` com a prop `brand`.

### Classes de Cores e Superfície Permitidas

- **Desenvolvedor:** `text-dev`, `bg-dev`, `border-dev`, `hover:text-dev`, `group-hover:text-dev`, etc.
- **Editor:** `text-editor`, `bg-editor`, `border-editor`, `hover:text-editor`, `group-hover:text-editor`, etc.
- **Console & Holograma:** `text-obsidian`, `bg-obsidian`, `text-magenta`, `text-cyan-glow`, `border-cyan-glow/30`, etc.
- **Variações de Opacidade:** `bg-dev/20`, `border-editor/50`, `text-dev/80`, etc.
- **Superfícies semânticas:** `, `, `border-border`, `text-fg`, `text-fg-muted`.
- **CSS Variables:** Para uso em JavaScript ou CSS inline: `var(--color-dev)`, `var(--color-editor)`, `var(--color-obsidian)`, `var(--color-magenta)`, `var(--color-cyan-glow)`

### Regras de Cores

- ⚠️ **Evite:** Usar hex colors (`#eaa64d`, `#4d91ea`) diretamente no código HTML/templates
- ⚠️ **Evite:** Usar `text-[#eaa64d]` ou sintaxe similar com valores arbitrários
- ✅ **PERMITIDO:** `text-editor`, `bg-dev`, `border-editor/30`
- ✅ **PERMITIDO:** CSS Variables: `color: var(--color-dev)`, `backgroundColor: 'var(--color-editor)'`
- ⚠️ **EVITE:** criar utilitários customizados de sombra/borda em componentes ou em `main.css`.
- ✅ **PERMITIDO:** use classes nativas do Tailwind e combine com as cores temáticas quando precisar de profundidade (`shadow-sm`, `shadow-lg`, `ring-1`, `ring-inset`, `border-border`).

## Animacoes

- O padrao de animacao do projeto e `@vueuse/motion`.
- Reveals de pagina devem usar `v-motion-scroll-visible`.
- Evite criar keyframes locais para efeitos que o Motion cobre.
- Animacoes de interacao devem priorizar variantes do Motion (`hovered`, `tapped`) e transicoes utilitarias quando necessario.
