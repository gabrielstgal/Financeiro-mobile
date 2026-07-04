# Finanças Pessoais

Aplicativo de finanças pessoais desenvolvido na UNIFACISA. O projeto é dividido
em dois módulos: uma **API REST** (backend) e um **app mobile** (React Native /
Expo).

## Estrutura do projeto

```
FinanceiroMobile/
├── backend/    # API REST — Node.js + Express + SQLite
└── app/        # App mobile — React Native + Expo
```

## Stack

**Backend**
- Node.js + Express
- SQLite (`better-sqlite3`)
- JWT (`jsonwebtoken`) + `bcryptjs`
- Arquitetura MVC + Service Layer

**App**
- React Native `0.85` + Expo `~56`
- React Navigation (stack + bottom tabs)
- Axios (consumo da API)
- `expo-secure-store` (armazenamento do token JWT)

## Como rodar

### 1. Backend

```bash
cd backend
npm install
npm run dev      # com auto-reload (node --watch)
# ou
npm start
```

O servidor sobe em `http://localhost:3000`. O banco `financeiro.db` é criado
automaticamente no primeiro boot.

Crie um arquivo `backend/.env`:

| Var          | Descrição                             |
|--------------|---------------------------------------|
| `PORT`       | Porta do servidor (default 3000)      |
| `JWT_SECRET` | Segredo usado para assinar os tokens  |

### 2. App

```bash
cd app
npm install
npm start        # abre o Expo Dev Tools
# ou: npm run android / npm run ios / npm run web
```

> Ajuste a URL base da API no app para apontar para o endereço onde o backend
> está rodando (ex.: o IP da sua máquina na rede local, para testar no celular).

## Endpoints da API

| Método | Rota                              | Auth | Caso de uso |
|--------|-----------------------------------|------|-------------|
| POST   | `/api/auth/register`              | Não  | UC01        |
| POST   | `/api/auth/login`                 | Não  | UC01        |
| GET    | `/api/finance/summary`            | JWT  | UC03        |
| POST   | `/api/finance/transactions`       | JWT  | UC02        |
| DELETE | `/api/finance/transactions/:id`   | JWT  | UC05        |

> O Simulador de Investimentos (UC04) é calculado localmente no app, sem chamada
> ao backend.

Veja `backend/requests.http` para exemplos de chamada de cada endpoint.

## Licença

Projeto acadêmico — UNIFACISA.
