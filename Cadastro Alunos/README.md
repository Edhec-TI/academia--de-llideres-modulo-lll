# Cadastro de Alunos - Academia de Líderes Módulo III

> Aplicação web de alta performance para o registro e gerenciamento de participantes do programa Academia de Líderes.

**Autor:** Fabio Costa, Analista de Dados EDHEC.

---

![React](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4.1-purple?style=for-the-badge&logo=vite)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4.11-38B2AC?style=for-the-badge&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-2.54.0-3ECF8E?style=for-the-badge&logo=supabase)

---

## ❯ Sobre o Projeto

Este projeto consiste em uma **Single-Page Application (SPA)** desenvolvida para otimizar e modernizar o processo de inscrição dos participantes do **"Academia de Líderes Módulo III"**. A plataforma oferece uma interface de usuário limpa, intuitiva e responsiva, focada em proporcionar uma experiência de cadastro fluida e livre de erros.

A aplicação foi construída com uma arquitetura moderna, utilizando o Supabase como serviço de Backend (BaaS), o que permite que a interface do usuário se comunique diretamente com o banco de dados de forma segura e eficiente.

## ✨ Funcionalidades Principais

- **Formulário de Inscrição Detalhado:** Coleta de dados cadastrais, profissionais e de localização de forma estruturada.
- **Validação de Dados em Tempo Real:** Utilização do Zod para validação robusta de schemas, garantindo a integridade dos dados antes do envio ao backend.
- **Gerenciamento de Estado Eficiente:** Emprego do React Hook Form para controle de formulários e do TanStack Query para gerenciamento de estado do servidor.
- **Feedback Interativo ao Usuário:** Notificações (Toasts) para status de sucesso ou erro e indicadores de carregamento durante a submissão.
- **Interface Responsiva e Moderna:** Desenvolvida com Tailwind CSS e componentes Shadcn/UI, garantindo uma experiência de uso consistente em múltiplos dispositivos.

## 🛠️ Pilha de Tecnologias (Tech Stack)

A aplicação foi construída utilizando um conjunto de tecnologias de ponta:

| Categoria | Tecnologia | Versão |
| :--- | :--- | :--- |
| **Frontend** | React | `18.3.1` |
| | Vite | `5.4.1` |
| | TypeScript | `5.5.3` |
| **Estilização** | Tailwind CSS | `3.4.11` |
| | Shadcn/UI | `N/A` |
| **Formulários** | React Hook Form | `7.53.0` |
| | Zod | `3.23.8` |
| **Backend & DB** | Supabase (BaaS) | `2.54.0` |
| **Roteamento** | React Router DOM | `6.26.2` |

## 🚀 Como Executar o Projeto Localmente

Para executar este projeto em seu ambiente de desenvolvimento local, siga os passos abaixo.

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- [NPM](https://www.npmjs.com/) ou [Bun](https://bun.sh/)

### Instalação e Execução


1.  **Instale as dependências:**
    ```sh
    npm install
    # ou, se estiver usando Bun
    bun install
    ```

2.  **Configure as Variáveis de Ambiente:**
    - Renomeie o arquivo `.env.example` (se houver) para `.env`.
    - Insira as chaves da sua API do Supabase no arquivo `.env`:
      ```env
      VITE_SUPABASE_URL="SUA_URL_SUPABASE"
      VITE_SUPABASE_ANON_KEY="SUA_CHAVE_ANON_SUPABASE"
      ```

3.  **Inicie o servidor de desenvolvimento:**
    ```sh
    npm run dev
    # ou
    bun run dev
    ```

4.  Abra [http://localhost:5173](http://localhost:5173) (ou a porta indicada no seu terminal) no seu navegador para ver a aplicação.

## ☁️ Arquitetura do Backend

Este projeto utiliza **Supabase** como uma solução de **Backend-as-a-Service (BaaS)**. Isso significa que não há um servidor de aplicação tradicional. A aplicação frontend se comunica diretamente com a API do Supabase para realizar as operações de banco de dados (CRUD).

- **Autenticação e Segurança:** A comunicação é protegida por meio de chaves de API (Anon Key) e políticas de segurança de nível de linha (Row Level Security - RLS) configuradas diretamente no painel do Supabase.
- **Banco de Dados:** Os dados do formulário são persistidos em uma tabela PostgreSQL no Supabase, chamada `Cadastro_Alunos_Mod_lll`.
- **Migrações:** A estrutura do banco de dados é versionada e gerenciada através dos arquivos de migração localizados em `supabase/migrations`.

---

<p align="center">
  Desenvolvido com ❤️ por <strong>Fabio Costa</strong>
</p>