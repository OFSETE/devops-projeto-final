# DevOps - Sistema de Gerenciamento de Clientes e Favoritos

Este é um projeto fullstack desenvolvido para a atividade prática de DevOps, focando em simplicidade de desenvolvimento, facilidade de deploy e integração contínua (CI/CD). O sistema permite o gerenciamento de clientes e o salvamento de produtos favoritos a partir da **Fake Store API**.

---

## 🏛 Arquitetura do Projeto

O projeto adota uma arquitetura de Monorepo simples, contendo o backend (API REST) e o frontend (SPA) na mesma estrutura de diretórios. O banco de dados escolhido foi o SQLite pela simplicidade e portabilidade (não necessita de servidor externo para rodar).

- **Backend**: Serve a API em `Node.js` com `Express` e consome a *Fake Store API*.
- **Frontend**: Aplicação SPA desenvolvida em `React` e empacotada com `Vite`.
- **Banco de Dados**: `SQLite` gerenciado e tipado através do `Prisma ORM`.

---

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** com **Express**
- **Prisma ORM** e **SQLite**
- **Axios** (para requisições à API Externa)
- **Swagger/OpenAPI** (para documentação)

### Frontend
- **React** (com Vite)
- **TailwindCSS** (Estilização)
- **Lucide React** (Ícones)
- **React Hot Toast** (Notificações)
- **Axios** (Requisições à API local)

### Infraestrutura, DevOps & Cloud
- **Docker** & **Docker Compose**
- **GitHub Actions** (CI/CD Pipeline)
- **Cloudflare Pages** (Deploy automático do Frontend)
- **Render / Cloudflare Workers** (Deploy do Backend)
- **Cloudflare Analytics** (Monitoramento do tráfego)

---

## 📂 Estrutura de Pastas

```text
/
├── backend/                  # API REST
│   ├── prisma/               # Configuração e schema do banco de dados (SQLite)
│   ├── src/                  # Código-fonte
│   │   ├── controllers/      # Lógica das rotas (Customer e Favorite)
│   │   ├── services/         # Integrações externas (Fake Store API)
│   │   ├── index.js          # Ponto de entrada e middlewares
│   │   ├── routes.js         # Definição de rotas da API
│   │   ├── db.js             # Instância do Prisma
│   │   └── swagger.json      # Documentação da API
│   ├── Dockerfile            # Imagem do Backend
│   └── package.json          
│
├── frontend/                 # Aplicação React
│   ├── src/
│   │   ├── components/       # Telas e formulários (Listagem, Criação, Favoritos)
│   │   ├── api.js            # Configuração do Axios e chamadas para o Backend
│   │   ├── App.jsx           # Roteamento (React Router)
│   │   └── index.css         # Configurações do Tailwind
│   ├── Dockerfile            # Imagem NGINX para o Frontend
│   └── package.json
│
├── .github/workflows/        # Pipelines do GitHub Actions
│   └── ci-cd.yml             # Validação e deploy
│
├── docker-compose.yml        # Orquestração local das duas aplicações
└── README.md                 # Documentação do projeto
```

---

## ⚙️ Variáveis de Ambiente

Crie ou edite os arquivos `.env` baseados nos exemplos `.env.example`.

### No Backend (`backend/.env`)
```env
PORT=3000
DATABASE_URL="file:./dev.db"
```

### No Frontend (`frontend/.env`)
```env
VITE_API_URL="http://localhost:3000/api"
# Em produção, apontar para a URL de deploy (ex: https://meu-backend.onrender.com/api)
```

---

## 🛠 Como Rodar Localmente (Sem Docker)

1. Clone o repositório.
2. Inicie o backend:
   ```bash
   cd backend
   npm install
   npx prisma migrate dev --name init
   npm run dev
   ```
   *A API estará rodando em: `http://localhost:3000`*
   *A documentação Swagger estará em: `http://localhost:3000/api-docs`*

3. Inicie o frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *O Frontend estará rodando em: `http://localhost:5173`*

---

## 🐳 Como Rodar Localmente (Com Docker)

O projeto possui um arquivo `docker-compose.yml` pré-configurado na raiz do repositório. O compose já se encarrega de subir o backend (e rodar as migrações) e o frontend num container web (Nginx).

1. Na pasta raiz do projeto, execute:
   ```bash
   docker-compose up --build
   ```

2. Acesse:
   - **Frontend**: `http://localhost:8080`
   - **Backend**: `http://localhost:3000`

---

## 🔄 Pipeline CI/CD (GitHub Actions)

A pipeline configurada em `.github/workflows/ci-cd.yml` realiza os seguintes passos automaticamente quando um push é feito para a branch `main`:

1. **Build & Test**:
   - Instala dependências do backend.
   - Gera o Prisma Client.
   - Instala dependências do frontend e roda o `ESLint`.
   - Gera o bundle de produção do frontend (`npm run build`).
2. **Deploy Automático**:
   - Uma vez validados todos os passos, a pipeline envia os artefatos estáticos para o **Cloudflare Pages**.

---

## ☁️ Deploy e Cloudflare

### Deploy do Frontend (Gratuito via Cloudflare Pages)
1. Crie uma conta na Cloudflare e acesse "Pages".
2. Conecte ao seu repositório no GitHub.
3. Configure:
   - Branch: `main`
   - Build command: `cd frontend && npm install && npm run build`
   - Build output directory: `frontend/dist`
   - Variáveis de ambiente: `VITE_API_URL` apontando para o seu backend.

### Monitoramento Cloudflare
1. Acesse **Cloudflare Web Analytics** no seu painel.
2. Cadastre o domínio do seu frontend.
3. O Cloudflare começará automaticamente a fornecer relatórios sobre acessos (page views, visitantes únicos, Core Web Vitals).

### Deploy do Backend (Sugestão: Render)
1. Crie uma conta no Render (render.com) e crie um "Web Service".
2. Conecte com o GitHub.
3. Root Directory: `backend`
4. Build Command: `npm install && npx prisma generate && npx prisma migrate deploy`
5. Start Command: `npm start`
6. Cadastre no Render as variáveis de ambiente necessárias.

---

## 🔗 Endpoints da API

- `GET /api/health`: Health check endpoint.
- `GET /api/customers`: Lista todos os clientes.
- `POST /api/customers`: Cria um novo cliente (name, email).
- `PUT /api/customers/:id`: Edita um cliente.
- `DELETE /api/customers/:id`: Remove um cliente (apaga favoritos em cascata).
- `GET /api/customers/:id/favorites`: Lista os produtos favoritos consumindo dados da Fake Store API.
- `POST /api/customers/:id/favorites`: Adiciona um `productId` aos favoritos.
- `DELETE /api/customers/:id/favorites/:productId`: Remove um favorito.

---

## 📝 Commits Semânticos Sugeridos

Para manter a organização do repositório, sugere-se a utilização do padrão **Conventional Commits**:
- `feat:` Novas funcionalidades (ex: `feat: adiciona modal de clientes`).
- `fix:` Correções de bugs (ex: `fix: corrige crash na api de favoritos`).
- `chore:` Tarefas de manutenção ou dependências (ex: `chore: atualiza pacotes do npm`).
- `docs:` Alterações na documentação (ex: `docs: atualiza README`).
- `style:` Formatação de código sem impacto na lógica.
- `refactor:` Refatorações de código.

---

## 👥 Equipe
- **Matheus Filipe Alves Marinho** - 37023311
- **José Guilherme Rodrigues Lossio** - 37022996
