# Projeto: Avaliação de Retenção de Conhecimento - Pré-Teste

## 🚀 Visão Geral

Este projeto implementa uma aplicação web interativa destinada à **Avaliação de Retenção de Conhecimento** no contexto da **"Academia de Líderes - Módulo III"**. A plataforma facilita a coleta estruturada de respostas a um questionário de pré-teste, incluindo um mecanismo para aferir o nível de convicção do participante em relação às suas respostas. Os dados são persistidos em um ambiente de banco de dados robusto para análise subsequente.

**Autor:** Fábio Costa, Analista de Dados da Edhec.

## 🛠️ Stack Tecnológico

### Frontend

*   **React:** Biblioteca JavaScript declarativa para construção de interfaces de usuário reativas e componentes reutilizáveis.
*   **TypeScript:** Linguagem que estende JavaScript com tipagem estática, promovendo maior segurança, escalabilidade e manutenibilidade do código.
*   **Vite:** Ferramenta de build de próxima geração, otimizada para um ambiente de desenvolvimento ágil e builds de produção performáticos.
*   **shadcn/ui:** Coleção de componentes de UI acessíveis e personalizáveis, construídos sobre [Radix UI](https://www.radix-ui.com/) e estilizados com [Tailwind CSS](https://tailwindcss.com/).
*   **Tailwind CSS:** Framework CSS utilitário que acelera o desenvolvimento de interfaces através de classes de baixo nível.
*   **React Router DOM:** Solução padrão para roteamento declarativo em aplicações React de página única (SPA).
*   **React Hook Form & Zod:** Framework para gerenciamento de estado de formulários e validação de esquemas, garantindo a integridade e conformidade dos dados de entrada.
*   **TanStack Query:** Biblioteca para gerenciamento de estado de servidor, caching, sincronização e otimização de requisições de dados assíncronas.

### Backend & Persistência de Dados

*   **Supabase:** Plataforma open-source que oferece funcionalidades de Backend as a Service (BaaS), incluindo um banco de dados PostgreSQL, APIs instantâneas, autenticação e armazenamento de arquivos. Utilizado para a persistência e gestão dos dados do pré-teste.

## 📂 Estrutura do Projeto

A organização do diretório reflete uma arquitetura modular, visando clareza e facilidade de manutenção:

```
.
├── public/                 # Ativos estáticos (imagens, favicons, etc.)
├── src/
│   ├── components/         # Componentes React reutilizáveis (e.g., PreTestForm, SuccessDialog)
│   │   └── ui/             # Componentes de UI gerados via shadcn/ui
│   ├── hooks/              # Hooks React personalizados para lógica reutilizável
│   ├── integrations/       # Módulos de integração com serviços externos (e.g., Supabase client)
│   ├── lib/                # Funções utilitárias e helpers de propósito geral
│   ├── pages/              # Componentes de página que representam as rotas da aplicação (e.g., Index, NotFound)
│   ├── App.css             # Estilos CSS globais da aplicação
│   ├── App.tsx             # Componente raiz da aplicação, responsável pela configuração de roteamento e provedores
│   ├── index.css           # Estilos CSS base e globais
│   ├── main.tsx            # Ponto de entrada da aplicação (renderiza o componente `App`)
│   └── vite-env.d.ts       # Definições de tipo para o ambiente Vite
└── supabase/               # Configurações e migrações do ambiente Supabase
    ├── config.toml         # Arquivo de configuração do projeto Supabase
    └── migrations/         # Scripts SQL para controle de versão do esquema do banco de dados
```

## ✨ Funcionalidades Chave

*   **Interface de Pré-Teste Dinâmica:** Apresentação sequencial de 10 questões de múltipla escolha.
*   **Mecanismo de Convicção:** Slider interativo para que o participante quantifique seu nível de certeza em cada resposta.
*   **Validação de Entrada:** Validação robusta de campos obrigatórios (Nome Completo, CPF) e formato de dados.
*   **Persistência de Dados:** Submissão segura e armazenamento das respostas e níveis de convicção no banco de dados Supabase.
*   **Experiência do Usuário (UX):** Navegação intuitiva entre as questões e feedback visual claro.

## ⚙️ Como Executar Localmente

Para configurar e iniciar o ambiente de desenvolvimento local, siga as instruções abaixo:

1.  **Pré-requisitos:**
    *   **Node.js:** Versão 18 ou superior. Recomenda-se a utilização de `nvm` (Node Version Manager) para gerenciar as versões do Node.js.
    *   **npm:** Gerenciador de pacotes do Node.js (geralmente incluído com a instalação do Node.js).

2.  **Instalação de Dependências:**
    Navegue até o diretório raiz do projeto e execute o comando para instalar todas as dependências necessárias:
    ```bash
    npm install
    ```

3.  **Configuração do Supabase:**
    *   As credenciais de conexão com o Supabase (URL do projeto e `anon` key) devem ser configuradas no arquivo `src/integrations/supabase/client.ts` ou através de variáveis de ambiente, conforme a estratégia de configuração do projeto.
    *   As migrações do banco de dados Supabase devem ser aplicadas para provisionar o esquema de dados necessário.

4.  **Inicialização do Servidor de Desenvolvimento:**
    Para iniciar a aplicação em modo de desenvolvimento, com hot-reloading e preview instantâneo:
    ```bash
    npm run dev
    ```
    A aplicação estará acessível via navegador em `http://localhost:5173` (a porta pode variar e será indicada no terminal).

## 📦 Implantação (Deployment)

Para preparar a aplicação para um ambiente de produção, utilize o comando de build:

```bash
npm run build
```
Este comando gerará uma versão otimizada e empacotada da aplicação na pasta `dist/`, pronta para ser servida por qualquer servidor web estático ou plataforma de hospedagem compatível com aplicações React/Vite.

---

*Este `README.md` foi gerado automaticamente com base na análise e compreensão do projeto.*