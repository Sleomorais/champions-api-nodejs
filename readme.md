# ⚽ Champions League API

API REST desenvolvida em **Node.js + TypeScript + Express** que disponibiliza dados de:

- 🏟️ Clubes da UEFA Champions League
- 👟 Jogadores e suas estatísticas individuais

O projeto utiliza uma arquitetura organizada em camadas, facilitando a manutenção e evolução:

- controllers
- services
- repositories
- models
- utils

---

## 🚀 Tecnologias utilizadas

- Node.js
- TypeScript
- Express
- CORS
- tsx
- tsup

---

## 📂 Estrutura do projeto

src/
 ├─ controllers/
 │   ├─ clubs-controller.ts
 │   └─ players-controller.ts
 ├─ data/
 │   └─ clubs.json
 ├─ models/
 │   ├─ club-model.ts
 │   ├─ http-response-model.ts
 │   ├─ player-model.ts
 │   └─ statistics-model.ts
 ├─ repositories/
 │   ├─ clubs-repository.ts
 │   └─ players-repository.ts
 ├─ services/
 │   ├─ clubs-service.ts
 │   └─ players-service.ts
 ├─ utils/
 │   └─ http-helper.ts
 ├─ app.ts
 ├─ routes.ts
 └─ server.ts

---

## ⚙️ Requisitos

- Node.js 18+
- npm ou yarn

---

## 📦 Instalação

npm install

---

## ▶️ Executar em modo desenvolvimento

npm run start:dev

ou com watch:

npm run start:watch

---

## 🏗️ Gerar build

npm run dist

executar build:

npm run start:dist

---

## 🔧 Variáveis de ambiente

Crie o arquivo .env na raiz:

PORT=3000

---

## 🌐 Endpoints disponíveis

### Clubs

GET /clubs → lista todos os clubes

Exemplo de resposta:

{
  "id": 1,
  "name": "Real Madrid"
}

---

### Players

GET /players → lista todos os jogadores  
GET /players/:id → busca jogador por ID  
POST /players → cria jogador  
PATCH /players/:id → atualiza jogador  
DELETE /players/:id → remove jogador  

Modelo de jogador:

{
  "id": 1,
  "name": "Erling Haaland",
  "club": "Manchester City",
  "nationality": "Norway",
  "position": "Forward",
  "statistics": {
    "Overall": 92,
    "Pace": 90,
    "Shooting": 94,
    "Passing": 75,
    "Dribbling": 84,
    "Defending": 45,
    "Physical": 93
  }
}

---

## 🧩 Modelos TypeScript

ClubModel

id: number  
name: string  

PlayerModel

id: number  
name: string  
club: string  
nationality: string  
position: string  
statistics:
- Overall
- Pace
- Shooting
- Passing
- Dribbling
- Defending
- Physical

---

## 🛠️ Arquitetura adotada

- Controllers → camadas de entrada HTTP
- Services → regras de negócio
- Repositories → acesso a dados
- Models → tipagem com TypeScript

---

## 🏁 Objetivo

Este projeto tem como finalidade:

- prática com TypeScript
- organização de APIs REST
- estudo de arquitetura em camadas
- manipulação de dados esportivos

---
