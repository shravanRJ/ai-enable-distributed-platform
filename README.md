# AI-Powered Knowledge Assistant Platform

A mini internal ChatGPT for a company: users upload documents, ask questions, and the system answers using RAG + agents. Admins get usage, cost, and performance visibility.

---

## Table of Contents

- [Functional Requirements](#functional-requirements)
- [Non-Functional Requirements](#non-functional-requirements)
- [Cloud Architecture Constraints](#cloud-architecture-constraints)
- [System Design Questions](#system-design-questions)
- [Project Setup (Fastify)](#project-setup-fastify)

---

## Functional Requirements

### 1. User & Auth

- Users can:
  - Sign up / login
  - Create **workspaces**
- Each workspace has:
  - Its own documents
  - Its own chat history
- Use **JWT auth** (no OAuth needed).

### 2. Document Ingestion

Users can upload:

- PDF
- DOCX
- TXT
- Markdown

System must:

- Parse text
- Chunk documents
- Generate embeddings
- Store vectors
- Store original files

### 3. Question Answering (Core)

User can ask:

> “Based on my uploaded docs, answer this…”

System must:

- Retrieve relevant chunks
- Call LLM
- Return answer with sources

### 4. Agent Mode (Advanced)

User can enable **agent mode**.

Example:

> “Summarize all financial risks from my docs and generate an executive report.”

System should:

- Use tool calling
- Multi-step reasoning
- Memory per session

### 5. Observability

Admin dashboard:

- Total users
- Total documents
- Tokens used
- Avg response time
- Cost per workspace

---

## Non-Functional Requirements

### Load & Scale

Design for:

- 10,000 users
- 100,000 documents
- 1M chunks
- 50 concurrent QPS
- P95 latency &lt; 2 seconds

### Availability

- 99.9% uptime
- No single point of failure
- Graceful degradation if LLM fails

### Cost Constraints

Assume:

- Budget: **$200/month**
- Must show:
  - Cost optimization strategy
  - Caching
  - Batch embeddings
  - Rate limits

### Security

- JWT auth
- Workspace isolation
- No data leakage
- Signed S3 URLs

---

## Cloud Architecture Constraints

### Storage

- **Original files** → S3
- **Metadata** → PostgreSQL
- **Vectors** → pgvector

### Compute

Choose one and justify:

| Option | Stack |
|--------|--------|
| **A (Serverless)** | API Gateway, Lambda, SQS, RDS, S3 |
| **B (Containers)** | ECS Fargate, ALB, RDS, S3 |

### Networking

- Must be inside **VPC**
- Private subnets for DB
- Public for ALB/API Gateway
- Proper security groups

### Deployment

Decide and document:

- Docker or not?
- Terraform / CDK or not?
- CI/CD or not?

---

## System Design Questions (Principal Level)

Address in design doc:

1. **Chunking & embeddings**
   - Chunking strategy?
   - Re-embedding on updates?
2. **Caching & cost**
   - Cache frequent questions?
   - Avoid repeated LLM calls?
3. **Security**
   - Prevent prompt injection?
   - Prevent data leakage?
4. **Traffic & resilience**
   - Handle spikes in traffic?
   - Backpressure?
5. **Budget**
   - Keep costs under $200?
6. **Scale**
   - What fails first at 10x scale?

---

## Project Setup (Fastify)

This repo is the API backend, built with **Fastify**.

### Prerequisites

- Node.js 18+
- npm

### Install

```bash
npm install
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run build` | Compile TypeScript to `dist/` |
| `npm run start` | Run production server (`node dist/main.js`) |
| `npm run start:dev` | Run dev server with hot reload (`tsx watch`) |
| `npm run start:prod` | Same as `start` (production) |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

### Run locally

```bash
# Development (watch mode)
npm run start:dev

# Production (build first)
npm run build
npm run start
```

Server listens on **port 3000** (override with `PORT`).

### Health check

```bash
curl http://localhost:3000/health
# {"status":"ok"}
```

### Test API

Use these endpoints to verify the API is working:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/test` | Returns status payload (success, message, timestamp, version, env) |
| GET | `/api/test/ping` | Returns `{ "pong": true }` |

```bash
curl http://localhost:3000/api/test
curl http://localhost:3000/api/test/ping
```

### Auth API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth` | Returns `{ "success": true }` (placeholder for login/signup) |

```bash
curl -X POST http://localhost:3000/api/auth
# {"success":true}
```

### Folder structure (NestJS-style)

```
src/
├── main.ts                 # Bootstrap
├── app.ts                  # App factory, CORS, registers AppModule
├── app.module.ts           # Registers app controller + feature modules
├── app.controller.ts       # Root routes (e.g. /health)
├── app.service.ts          # App-level logic (health, etc.)
└── modules/
    ├── auth/
    │   ├── index.ts        # Module exports
    │   ├── auth.module.ts  # Registers auth controller at /api/auth
    │   ├── auth.controller.ts  # POST / → AuthService.login()
    │   └── auth.service.ts # Auth business logic
    └── test/
        ├── index.ts
        ├── test.routes.ts
        └── test.service.ts
```

### Tech stack (current)

- **Runtime:** Node.js (ESM)
- **Framework:** [Fastify](https://fastify.io/)
- **CORS:** `@fastify/cors`
- **Language:** TypeScript 5.x
- **Dev:** `tsx` for watch mode

---

## License

UNLICENSED (private).
