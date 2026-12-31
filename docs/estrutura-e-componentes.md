---
description: Estrutura de arquivos do projeto e regras para criação de componentes Vue 3
---

# Estrutura de Arquivos

- O projeto é desenvolvido em Vue.js (Composition API).
- Os componentes reutilizáveis devem ser criados em `src/components`.
- As views (páginas) principais devem ser criadas em `src/views`.
- Os componentes devem ser nomeados em PascalCase (ex: `MeuComponente.vue`).

# Componentes Vue

- Utilize a **Composition API** (`<script setup>`) para a criação de todos os componentes. O uso da Options API não é mais recomendado.
- Declare as `props` usando `defineProps`.
- Declare os eventos usando `defineEmits`.
- Mantenha a estrutura dos componentes organizada e limpa.
- Para métodos que interagem com APIs do navegador (como `window.open`), crie funções dentro do `<script setup>`.

# Reaproveitamento (PRIORIDADE MÁXIMA)

- **Antes de criar, procure.** Leia `src/components` e use o que já existe. Só crie um componente novo quando nenhum atual servir, nem com uma `prop` a mais.
- **Nunca copie blocos de classes ou de template.** Se o mesmo trecho aparecer em dois lugares, extraia um componente ou use `v-for` com uma lista de dados.
- **Cabeçalho e rodapé são únicos e iguais em todas as páginas.** Eles vêm do `PageLayout.vue`, que toda página usa. É proibido criar cabeçalho ou rodapé específico de página. A única exceção é o easter egg (`SecretView.vue`), que não tem nenhum dos dois.
- O que muda de uma página para outra é só a **cor primária**, definida pelo tema (veja [estilizacao.md](estilizacao.md)). A área de editor também mostra o WhatsApp no rodapé (`<page-layout whatsapp>`).

| Precisa de                      | Use                                           |
| ------------------------------- | --------------------------------------------- |
| Estrutura da página             | `PageLayout.vue`                              |
| Cabeçalho                       | `HeaderCore.vue` (dentro do `PageLayout.vue`) |
| Aviso de nova aba               | `NewTabHint.vue`                              |
| Rodapé com contatos             | `FooterContact.vue`                           |
| Botão ou link com cara de botão | `BaseButton.vue` (`tone`, `size`, `brand`)    |
| Título de seção                 | `SectionTitle.vue`                            |
| Seção da página de editor       | `Editor/EditorSection.vue`                    |
| Luzes de fundo (só na Home)     | `Dev/BackgroundLights.vue`                    |
