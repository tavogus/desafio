# Desafio Full Stack - Gerenciamento de Leads

Este projeto consiste em um sistema de gerenciamento de leads e propriedades, composto por um backend em NestJS e um frontend em Angular, utilizando PostgreSQL como banco de dados.

## Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

*   [Node.js](https://nodejs.org/) (versão LTS recomendada)
*   [Docker](https://www.docker.com/) e Docker Compose
*   [Git](https://git-scm.com/)
*   [Angular CLI](https://angular.io/cli) (opcional, mas recomendado: `npm install -g @angular/cli`)

## Estrutura do Projeto

*   `backend`: API desenvolvida em NestJS.
*   `frontend`: Aplicação web desenvolvida em Angular com PrimeNG.
*   `docker-compose.yml`: Arquivo para orquestração do banco de dados PostgreSQL.

## Passo a Passo para Execução

### 1. Clonar o Repositório

```bash
git clone git@github.com:tavogus/desafio.git
cd desafio
```

### 2. Configurar e Iniciar o Banco de Dados

Utilize o Docker Compose para subir o container do banco de dados PostgreSQL.

```bash
docker-compose up -d
```

O banco de dados estará acessível na porta `5432`.
**Credenciais (configuradas no docker-compose):**
*   **User:** admin
*   **Password:** password
*   **Database:** tmdigital_leads

### 3. Configurar e Executar o Backend

Abra um novo terminal e navegue para a pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor em modo de desenvolvimento:

```bash
npm run start:dev
```

O backend estará rodando em `http://localhost:3000`.
A API possui documentação automática (se configurado Swagger) ou endpoints acessíveis em `/leads` e `/properties`.

### 4. Configurar e Executar o Frontend

Abra um outro terminal e navegue para a pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

O frontend estará acessível em `http://localhost:4200`.

## Scripts Disponíveis

### Backend (`/backend`)
*   `npm run start`: Inicia a aplicação.
*   `npm run start:dev`: Inicia a aplicação em modo watch (desenvolvimento).
*   `npm test`: Executa os testes unitários.
*   `npm run test:e2e`: Executa testes end-to-end.

### Frontend (`/frontend`)
*   `npm start`: Inicia o servidor de desenvolvimento em `localhost:4200`.
*   `npm run build`: Compila a aplicação para produção na pasta `dist/`.
*   `npm test`: Executa testes unitários.

## Tecnologias Utilizadas

*   **Backend:** NestJS, TypeORM, PostgreSQL.
*   **Frontend:** Angular, PrimeNG, TailwindCSS (se configurado), Chart.js.
*   **Infraestrutura:** Docker.
