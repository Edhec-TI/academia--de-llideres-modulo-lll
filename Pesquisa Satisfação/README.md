# Aplicação de Pesquisa de Satisfação

Este projeto é uma aplicação web moderna e responsiva, desenvolvida para a coleta e gestão de pesquisas de satisfação. Construída com um stack tecnológico robusto e atual, a aplicação oferece uma experiência de usuário fluida e uma arquitetura escalável.

## Visão Geral Técnica

A arquitetura da aplicação é baseada em um frontend reativo e um backend serverless (via Supabase), garantindo alta performance e facilidade de manutenção.

### Frontend

O frontend é desenvolvido utilizando:

*   **React.js**: Uma biblioteca JavaScript declarativa para construção de interfaces de usuário interativas.
*   **TypeScript**: Um superset tipado de JavaScript que melhora a robustez e a manutenibilidade do código.
*   **Vite**: Um bundler de próxima geração que oferece uma experiência de desenvolvimento extremamente rápida com Hot Module Replacement (HMR) instantâneo.
*   **Tailwind CSS**: Um framework CSS utility-first que permite a construção rápida de designs personalizados e responsivos diretamente no markup.
*   **shadcn/ui**: Uma coleção de componentes de UI reutilizáveis e acessíveis, construídos sobre [Radix UI](https://www.radix-ui.com/) e estilizados com Tailwind CSS, garantindo uma interface consistente e moderna.
*   **React Router DOM**: Para gerenciamento de rotas e navegação na aplicação single-page.
*   **React Hook Form & Zod**: Para validação e gerenciamento eficiente de formulários, com esquemas de validação robustos.
*   **TanStack Query (React Query)**: Para gerenciamento de estado assíncrono, caching de dados e sincronização com o servidor, otimizando a performance e a experiência do usuário.

### Backend e Banco de Dados

A camada de persistência e autenticação é gerenciada pelo **Supabase**, uma alternativa open-source ao Firebase. O Supabase fornece:

*   **PostgreSQL Database**: Um banco de dados relacional poderoso e confiável.
*   **Autenticação**: Gerenciamento de usuários e sessões.
*   **APIs Instantâneas**: Geração automática de APIs RESTful e GraphQL a partir do esquema do banco de dados.
*   **Realtime Subscriptions**: Capacidade de receber atualizações em tempo real do banco de dados.

A integração com o Supabase é feita através do SDK `@supabase/supabase-js` no lado do cliente.

## Estrutura do Projeto

O projeto segue uma estrutura modular, com componentes bem definidos e separação de responsabilidades:

*   `src/components/`: Contém os componentes React reutilizáveis, incluindo os componentes de UI do `shadcn/ui` (`src/components/ui/`) e componentes específicos da aplicação (e.g., `FormSelector.tsx`, `InformationSurveyForm.tsx`).
*   `src/pages/`: Define as principais visualizações da aplicação (e.g., `Index.tsx`, `NotFound.tsx`).
*   `src/hooks/`: Contém hooks React personalizados para lógica reutilizável.
*   `src/integrations/supabase/`: Configurações e tipos relacionados à integração com o Supabase.
*   `src/lib/`: Utilitários e funções auxiliares.
*   `public/`: Ativos estáticos como `favicon.ico` e imagens.
*   `supabase/`: Configurações e migrações do Supabase CLI.

## Scripts de Desenvolvimento

Para iniciar o ambiente de desenvolvimento:

*   `npm install`: Instala todas as dependências do projeto.
*   `npm run dev`: Inicia o servidor de desenvolvimento Vite, com HMR.
*   `npm run build`: Compila a aplicação para produção.
*   `npm run lint`: Executa o linter (ESLint) para verificar problemas de código.

## Considerações de Design

A aplicação adere aos princípios de design moderno e responsivo, utilizando o sistema de design do `shadcn/ui` para garantir uma experiência de usuário consistente em diferentes dispositivos. A personalização visual é facilitada pelo Tailwind CSS, permitindo ajustes finos na estilização.

## Atribuição do Projeto

**Desenvolvedor Principal:** Fábio Costa, Analista de Dados Edhec