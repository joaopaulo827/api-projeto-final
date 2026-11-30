# API · Biblioteca Digital

Controle do acervo de uma biblioteca (escolar, comunitária ou de empresa): livros, autores, empréstimos e devoluções com prazo.

Projeto final do Curso Técnico em Desenvolvimento de Sistemas · SENAI.

**API publicada:** https://api-projeto-final-69dy.onrender.com

## Tecnologias

Node.js 24 · Express 5 · PostgreSQL (Neon) · Prisma 7 · bcryptjs · JSON Web Token · Render

## Banco de dados

| Tabela | Campos |
|---|---|
| usuarios | id, nome, email (único), senhaHash, criadoEm |
| generos | id, nome (único) |
| livros | id, titulo, isbn, ano, status, generoId, criadoEm |

Cada item de `generos` tem vários `livros` (relacionamento 1:N pela chave estrangeira `generoId`).

## Rotas

| Método | Rota | Login | Status |
|---|---|---|---|
| POST | /api/auth/cadastro | não | 201, 400, 409 |
| POST | /api/auth/login | não | 200, 400, 401 |
| GET | /api/auth/me | sim | 200, 401 |
| GET | /api/generos | não | 200 |
| POST | /api/generos | sim | 201, 400, 401, 409 |
| GET | /api/livros | não | 200 |
| GET | /api/livros/:id | não | 200, 400, 404 |
| POST | /api/livros | sim | 201, 400, 401 |
| PUT | /api/livros/:id | sim | 200, 400, 401, 404 |
| DELETE | /api/livros/:id | sim | 204, 400, 401, 404 |

Rotas com login exigem o cabeçalho `Authorization: Bearer <token>`, com o token devolvido pelo login.

Exemplo de cadastro (`POST /api/livros`):

```json
{
  "titulo": "A Hora da Estrela",
  "isbn": "9788532508120",
  "ano": 1977,
  "generoId": 1
}
```

## Formato dos erros

Todo erro responde `{ "erro": "mensagem" }`. Erros de dados (400) trazem também `"detalhes": [ ... ]`.
400 dados inválidos · 401 sem login ou token inválido · 404 não encontrado · 409 valor repetido.

## Como rodar no computador ou no codespace

```bash
npm install
cp .env postgresql://neondb_owner:npg_cumxvR9f3pgY@ep-icy-tree-b6s4dzta.c-2.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require 
cp    .env 02df1909c933e553e837f30bd69dcf7871489b52050f09207a4db81bad074405
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
```

## Testes

Coleção do Postman em `postman/`: importe, troque `baseUrl` e rode a coleção inteira (o login guarda o token sozinho).