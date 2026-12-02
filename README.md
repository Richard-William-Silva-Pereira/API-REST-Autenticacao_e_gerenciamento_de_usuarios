# API REST - Autenticação e Gerenciamento

API REST de autenticação e gerenciamento de usuários construída com NestJS, Prisma ORM e MySQL.

## Funcionalidades

- Registro e login de usuários com JWT
- Recuperação de senha por e-mail
- CRUD completo de usuários (restrito a administradores)
- Upload de foto de perfil
- Controle de acesso por roles (Admin / User)
- Hash de senhas com bcrypt
- Rate limiting com `@nestjs/throttler`

## Tecnologias

- [NestJS](https://nestjs.com/) — framework Node.js
- [Prisma ORM v7](https://www.prisma.io/) — acesso ao banco de dados
- [MySQL / MariaDB](https://mariadb.org/)
- [JWT](https://jwt.io/) via `@nestjs/jwt`
- [bcrypt](https://www.npmjs.com/package/bcrypt) — hash de senhas
- [Nodemailer](https://nodemailer.com/) + [Pug](https://pugjs.org/) — envio de e-mail com template
- [Vitest](https://vitest.dev/) — testes

## Pré-requisitos

- Node.js 20+
- MySQL ou MariaDB em execução local
- Banco de dados criado (ex: `api`)

## Configuração

1. Clone o repositório e instale as dependências:

```bash
git clone https://github.com/Richard-William-Silva-Pereira/API-REST-Autenticacao_e_gerenciamento_de_usuarios
cd API-REST-Autenticacao_e_gerenciamento_de_usuarios
npm install
```

2. Copie o arquivo de exemplo e preencha com seus dados:

```bash
cp .env.example .env
```

```env
DATABASE_URL="mysql://user:password@localhost:3306/db_name"
JWT_SECRET="sua-chave-secreta"
```

3. Execute as migrations do banco:

```bash
npx prisma migrate deploy
```

4. Inicie o servidor:

```bash
# desenvolvimento (hot reload)
npm run dev

# produção
npm run start:prod
```

A API sobe em `http://localhost:3000` por padrão.

## Endpoints

### Autenticação — `/auth`

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| POST | `/auth/register` | Registra novo usuário | — |
| POST | `/auth/login` | Realiza login e retorna JWT | — |
| POST | `/auth/forget` | Envia e-mail de recuperação de senha | — |
| POST | `/auth/resert` | Redefine a senha via token | — |
| POST | `/auth/me` | Retorna dados do usuário logado | ✅ |
| POST | `/auth/photo` | Faz upload de foto de perfil (PNG) | ✅ |

### Usuários — `/users`

Todos os endpoints abaixo exigem autenticação JWT e role **Admin**.

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/users` | Cria usuário |
| GET | `/users` | Lista todos os usuários |
| GET | `/users/:id` | Busca usuário por ID |
| PUT | `/users/:id` | Atualiza todos os campos do usuário |
| PATCH | `/users/:id` | Atualiza campos parcialmente |
| DELETE | `/users/:id` | Remove usuário |

### Exemplo de registro

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@email.com",
    "password": "senha123"
  }'
```

Resposta:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Exemplo de requisição autenticada

```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer <token>"
```

## Scripts disponíveis

```bash
npm run dev          # inicia em modo watch
npm run build        # compila o projeto
npm run test         # roda os testes unitários
npm run test:e2e     # roda os testes end-to-end
npm run test:cov     # cobertura de testes
npm run lint         # lint com oxlint
npm run format       # formata com prettier
```

## Estrutura do projeto

```
src/
├── auth/           # autenticação (login, registro, JWT, recuperação de senha)
├── user/           # CRUD de usuários
├── prisma/         # serviço do Prisma
├── guards/         # AuthGuard e RoleGuard
├── decoratorsCustom/   # @User(), @ParamId(), @Roles()
├── interceptors/   # log de requisições
├── middlewares/    # validação de ID
├── file/           # serviço de upload
├── enums/          # roles
└── template/       # template de e-mail (Pug)
prisma/
├── schema.prisma   # modelo de dados
└── migrations/     # histórico de migrations
```

## Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | URL de conexão com o banco MySQL/MariaDB |
| `JWT_SECRET` | Chave secreta para assinar os tokens JWT |
