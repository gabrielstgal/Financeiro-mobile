# Financas Pessoais - Backend

API REST do aplicativo de Financas Pessoais (UNIFACISA).

## Stack
- Node.js + Express
- SQLite (`better-sqlite3`)
- JWT (`jsonwebtoken`) + `bcryptjs`
- Arquitetura MVC + Service Layer

## Como rodar

```bash
cd backend
npm install
npm run dev      # com auto-reload (node --watch)
# ou
npm start
```

O servidor sobe em `http://localhost:3000`. O banco `financeiro.db`
e criado automaticamente no primeiro boot.

## Variaveis de ambiente (`.env`)
| Var | Descricao |
|-----|-----------|
| `PORT` | Porta do servidor (default 3000) |
| `JWT_SECRET` | Segredo usado para assinar os tokens JWT |

## Endpoints

| Metodo | Rota | Auth | Caso de uso |
|--------|------|------|-------------|
| POST | `/api/auth/register` | Nao | UC01 |
| POST | `/api/auth/login` | Nao | UC01 |
| GET | `/api/finance/summary` | JWT | UC03 |
| POST | `/api/finance/transactions` | JWT | UC02 |
| DELETE | `/api/finance/transactions/:id` | JWT | UC05 |

> O Simulador de Investimentos (UC04) e calculado localmente no app,
> sem chamada ao backend.

Veja `requests.http` para exemplos de chamada de cada endpoint.
