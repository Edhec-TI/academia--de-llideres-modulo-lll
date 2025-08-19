# Pós-Teste da Academia de Líderes - Edhec

Uma aplicação web moderna e responsiva para a coleta e análise de dados do Pós-Teste da Academia de Líderes da Edhec.

---

## 📜 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [✨ Funcionalidades Principais](#-funcionalidades-principais)
- [🛠️ Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [🚀 Como Começar](#-como-começar)
- [📂 Estrutura do Projeto](#-estrutura-do-projeto)
- [👨‍💻 Autor](#-autor)

---

## 📖 Sobre o Projeto

Este projeto foi desenvolvido para modernizar e otimizar o processo de coleta de dados do Pós-Teste da Academia de Líderes. A aplicação oferece um formulário intuitivo e fácil de usar para os participantes, e os dados são armazenados de forma segura para posterior análise pela equipe da Edhec.

---

## ✨ Funcionalidades Principais

-   **Formulário Dinâmico:** Campos interativos com validação em tempo real para uma melhor experiência do usuário.
-   **Interface Moderna:** Design limpo e profissional, construído com as melhores práticas de UI/UX.
-   **Responsividade:** Totalmente funcional em desktops, tablets e dispositivos móveis.
-   **Segurança:** Armazenamento seguro dos dados na plataforma Supabase.

---

## 🛠️ Tecnologias Utilizadas

A aplicação foi construída com um conjunto de tecnologias de ponta para garantir a melhor performance, escalabilidade e experiência de desenvolvimento:

| Tecnologia | Descrição |
| :--- | :--- |
| **React** | Biblioteca JavaScript para construção de interfaces de usuário. |
| **TypeScript** | Superset do JavaScript que adiciona tipagem estática ao código. |
| **Vite** | Build tool de última geração que otimiza o fluxo de desenvolvimento. |
| **Tailwind CSS** | Framework CSS utility-first para estilização rápida e customizável. |
| **shadcn/ui** | Coleção de componentes de UI para React, focados em acessibilidade. |
| **Supabase** | Plataforma de Backend as a Service (BaaS) para banco de dados e APIs. |
| **React Hook Form**| Biblioteca para gerenciamento de formulários complexos. |
| **Zod** | Ferramenta para validação de schemas de dados. |
| **TanStack Query**| Gerenciamento de estado assíncrono e caching de dados. |

---

## 🚀 Como Começar

Siga os passos abaixo para executar o projeto em seu ambiente local.

### Pré-requisitos

-   [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
-   [npm](https://www.npmjs.com/) (geralmente instalado com o Node.js)

### Instalação

1.  **Navegue até o diretório do projeto.**
2.  **Instale as dependências:**
    ```bash
    npm install
    ```
3.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    A aplicação estará disponível no seu navegador em `http://localhost:8080`.

---

## 📂 Estrutura do Projeto

A estrutura de pastas foi organizada para promover a manutenibilidade e escalabilidade do código:

```
/
├── public/             # Arquivos estáticos (ícones, imagens)
├── src/
│   ├── components/     # Componentes React reutilizáveis
│   │   ├── ui/         # Componentes base do shadcn/ui
│   │   └── PreTestForm.tsx # Exemplo de componente customizado
│   ├── hooks/          # Hooks customizados (ex: use-toast)
│   ├── integrations/   # Módulos de integração com serviços externos
│   │   └── supabase/   # Configuração do cliente Supabase
│   ├── lib/            # Funções utilitárias (ex: utils.ts)
│   ├── pages/          # Componentes que representam as páginas
│   ├── App.tsx         # Componente raiz da aplicação
│   └── main.tsx        # Ponto de entrada do React
├── supabase/           # Configurações da CLI do Supabase
└── ...                 # Outros arquivos de configuração (vite, tailwind, etc.)
```

---

## 👨‍💻 Autor

*   **Fabio Costa** - Analista de Dados na Edhec

---
