# 🏋️ Academia Manager — Full Stack

Sistema completo de gerenciamento de academia, evoluído do projeto CRUD inicial.

## Stack

### Frontend
- React + TypeScript + Vite
- Atomic Design
- Login integrado à API

### Backend
- Node.js + Express
- Prisma ORM
- MySQL
- JWT
- bcryptjs
- Swagger/OpenAPI
- CORS

## Módulos

- Autenticação e usuários
- Planos
- Alunos
- Instrutores
- Treinos
- Frequências
- Dashboard

## Banco de dados

Configure `backend/.env` a partir de `backend/.env.example`:

```env
DATABASE_URL="mysql://root:SUA_SENHA@localhost:3306/academia"
JWT_SECRET="uma-chave-secreta-forte"
PORT=3001
```

Crie o banco no MySQL:

```sql
CREATE DATABASE academia;
```

Depois:

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

## Login inicial

- Email: `admin@academia.com`
- Senha: `admin123`

Troque essa senha em ambiente real.

## Swagger

Com a API rodando, acesse:

`http://localhost:3001/docs`

Use o botão **Authorize** e informe `Bearer SEU_TOKEN`.

## Frontend

Na raiz:

```bash
npm install
npm run dev
```

Opcionalmente, crie `.env`:

```env
VITE_API_URL=http://localhost:3001/api
```

O frontend agora busca, cria, atualiza e exclui dados diretamente na API, e o banco MySQL é a fonte de dados principal.
"# academia-crud" 
