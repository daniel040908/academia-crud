# Academia API — Node.js + Express + Prisma + MySQL + JWT

## 1. Configurar MySQL

Crie o banco:

```sql
CREATE DATABASE academia;
```

Copie `.env.example` para `.env` e ajuste:

```env
DATABASE_URL="mysql://root:SUA_SENHA@localhost:3306/academia"
JWT_SECRET="uma-chave-secreta-forte"
PORT=3001
```

## 2. Instalar

```bash
npm install
npx prisma generate
```

## 3. Criar as tabelas

```bash
npx prisma migrate dev --name init
```

## 4. Dados iniciais

```bash
npx prisma db seed
```

Usuário inicial:

- Email: `admin@academia.com`
- Senha: `admin123`

## 5. Rodar

```bash
npm run dev
```

## Swagger

`http://localhost:3001/docs`

## Rotas

### Autenticação — públicas

- `POST /api/auth/register`
- `POST /api/auth/login`

### Protegidas por JWT

Cada recurso possui:

- `GET /api/{recurso}`
- `GET /api/{recurso}/:id`
- `POST /api/{recurso}`
- `PUT /api/{recurso}/:id`
- `DELETE /api/{recurso}/:id`

Recursos:

- `planos`
- `alunos`
- `instrutores`
- `treinos`
- `frequencias`

Use `Authorization: Bearer SEU_TOKEN`.
