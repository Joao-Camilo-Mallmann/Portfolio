---
description: Princípios de polimento de interface (UI/UX) - tipografia, sombras, animações e hit areas
---

# 11. Polimento de Interface (UI/UX) - Princípios do make-interfaces-feel-better

- **OBRIGATÓRIO:** Aplicar os princípios do design de interações para que a interface não pareça amadora, através das regras abaixo:

## Baseline de Qualidade Atual

- Manter o padrão visual das últimas entregas: interfaces com personalidade, contraste intencional e hierarquia clara.
- Cards de destaque devem ter presença visual real (luz/glow suave, borda/ring consistente e feedback de interação perceptível).
- Evitar visual “genérico”; cada bloco principal deve ter uma intenção estética clara.
- Toda animação precisa parecer polida: entrada com propósito, hover/tap legível e ritmo coerente.

## Tipografia Escrita

- **LEIA o /make-interfaces-feel-better.md** para entender os princípios.
- Aplique antialiasing na root do projeto (ex: `antialiased`) para ter textos mais consistentes e nítidos.
- Números dinâmicos: sempre adicionar `tabular-nums` em componentes com numerais instáveis para prevenir quebras e solavancos da UI.
- Quebras de título: prefira usar `text-wrap: balance` (para títulos grandes) e `text-wrap: pretty` (para blocos de texto grandes), prevenindo linhas flutuantes (órbitas).
- Títulos com `shimmer-title` ou `overflow: hidden`: sempre incluir `padding-top` e `padding-bottom` (ex: `padding-top: 0.25em; padding-bottom: 0.1em;`) para que diacríticos e acentos (como o til `~` em "JOÃO") não sejam cortados pelo limite da caixa de texto.

## Formato, Sombras e Alinhamentos

- **Bordas Concêntricas:** É a principal regra visual. Container externo arredondado e filho interno arredondado NUNCA tem os mesmos raios visuais se houver padding em volta. Sempre aplique matematicamente: `outerRadius = innerRadius + padding`.
- **Alinhamento Óptico > Geométrico:** Ícones (principalmente triângulos e setas) raramente ficam balanceados numa div geométrica pura. É necessário ajustes manuais com paddings visuais.
- **Sombra Multicamada > Borda Sólida:** Prefira usar `shadow-sm`, `shadow-lg` e `ring-1 ring-inset` antes de recorrer a bordas pesadas. A combinação de sombra leve com ring sutil costuma funcionar melhor que uma borda sólida forte.
- **Imagens Profundas:** Imagens costumam fluir perfeitamente quando injetado borda super fina e clara `outline/line 1px` que mal seja registrada pelos olhos de uma só vez, criando elevação.

## Comportamento Tátil e Animações (Hit Areas)

- **Áreas Mínimas de Clique:** Garantir que qualque interação, por menor que seja o pino ou ícone visível, conte com espaço de Hit Area contendo no mínimo **40x40px** lógicos (adicione padding/pseudo-elementos). Áreas de impacto diferentes nunca se tocam.
- **Tátil no Click (`active` state):** Use exato `active:scale-[0.96]` (ou o equivalente nativo próximo `active:scale-95`) nos botões. Valores abaixo disso, como escala de 0.8, são inaceitáveis e afetam os sentidos.
- **Animações e Entradas:** Animações devem ser interrompíveis e curtas. Prefira Motion/Tailwind para entrada e `transition-opacity`/`transition-transform` para hover e tap.
  - Sempre fracione animações de bloco monolítico para `stagger` de seus elementos com um delay suave (~100ms) por elemento.
  - Saídas do conteúdo devem ser sutis, menores e com percursos curtos comparados com exibições grandiosas.
  - Nunca aplique animações em componentes de primeiríssimo layout sem intencionalidade.
- **Transition/GPU (Super Dicas):**
  - NUNCA submeta a diretiva `transition-all`. Acione propriedades específicas para salvar processamento (ex: `transition-opacity`, `transition-transform`). Tailwind resolve transformações por conta.
  - Use `will-change-transform` pontualmente e com parcimônia quando um elemento animado realmente precisar de ajuda da GPU.

## Evitar Cara de IA

- Títulos de seção são texto sólido, sem degradê. O nome metálico do banner da página Dev é a única exceção.
- Sem fundo em degradê nos cards, sem manchas de luz soltas atrás do conteúdo (a Home é a exceção atual) e sem ícone genérico em cima de cada texto.
- Card só quando agrupa algo que se clica ou se compara. Lista de textos usa colunas e linhas.
- Desenho ou imagem entra quando explica algo, não para enfeitar.
- **Referência: padrão visual do OFurry.** Sem card, ícone branco de traço simples com um único detalhe na cor primária e a explicação curta embaixo. Na página Dev, use `Dev/DevStackIcon.vue` como modelo.
- **Varie as larguras para a página respirar.** Imagens e projetos podem ocupar a largura toda; textos longos ficam em `max-w-6xl` e listas curtas em `max-w-3xl` no centro. Não deixe todas as seções com 100% da tela.
