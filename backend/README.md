# Swasthya Setu Backend

Production-ready NestJS backend for the Swasthya Setu elder-care platform.

## Stack

- NestJS + TypeScript
- PostgreSQL + Prisma
- JWT authentication
- OpenAI API for the wellness companion
- Multer for future voice/audio uploads
- class-validator DTO validation

## Structure

```text
backend/
  prisma/
    schema.prisma
  src/
    common/
      decorators/
      filters/
      guards/
      middleware/
      types/
    config/
    prisma/
    modules/
      ai/
      auth/
      caregivers/
      dashboard/
      health/
      sos/
      users/
      voice/
```

## Setup

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start:dev
```

The OpenAI key is optional in local development. Without `OPENAI_API_KEY`, the AI service returns a safe fallback companion response.

## Environment

```env
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/swasthya_setu?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
JWT_EXPIRES_IN="7d"
OPENAI_API_KEY=""
OPENAI_MODEL="gpt-4o"
```

## Main Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /users/:id`
- `POST /caregivers`
- `GET /caregivers/:userId`
- `POST /caregivers/link-elder`
- `GET /caregivers/:userId/elders`
- `POST /health`
- `GET /health/:userId`
- `GET /health/latest/:userId`
- `POST /voice`
- `GET /voice/history/:userId`
- `POST /sos`
- `GET /sos/:userId`
- `GET /dashboard/:userId`

Protected routes require:

```http
Authorization: Bearer <accessToken>
```

See [API_EXAMPLES.md](./docs/API_EXAMPLES.md) for request examples.
