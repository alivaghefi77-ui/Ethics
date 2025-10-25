# JWT Guardian — User Manual

This document explains how to install, configure, run, test, and deploy the JWT Guardian authentication example.

## Table of contents
- Requirements
- Installation
- Configuration (.env)
- Running (development/production)
- API endpoints (examples)
- Testing
- Security notes
- Troubleshooting

## Requirements
- Node.js 16+ (or latest LTS)
- npm 8+ (or yarn)
- MongoDB (for production or use a managed DB)

## Installation

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in values.

## Configuration (.env)

Required variables:

- `PORT` — server port (default 3000)
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — secret used to sign access tokens
- `JWT_REFRESH_SECRET` — secret used to sign refresh tokens

Do not commit `.env` to source control. Use environment variables in production.

## Running

Development (with nodemon):

```bash
npm run dev
```

Production:

```bash
npm start
```

## API Endpoints

Base path: `/api/auth`

- POST `/register` — register a new user
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Response: `{ accessToken, refreshToken }`

- POST `/login` — login
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Response: `{ accessToken, refreshToken }`

- POST `/refresh-token` — rotate refresh token
  - Body: `{ "refreshToken": "..." }`
  - Response: `{ accessToken, refreshToken }`

- GET `/protected` — example protected route
  - Header: `Authorization: Bearer <accessToken>`

## Testing

The test suite uses Jest and Supertest. Run:

```bash
npm test
```

To keep tests isolated, prefer using `mongodb-memory-server` locally (dev dependency). The current test suite uses the configured `MONGODB_URI` by default.

## Security notes

- Keep JWT secrets secure and rotate periodically.
- Consider hashing or rotating refresh tokens and adding a logout endpoint.
- Use HTTPS in production and secure cookie flags if using cookies for tokens.

## Troubleshooting

- "Undeclared 'require'" ESLint errors: add a `.eslintrc.js` with `env.node = true`.
- Tests failing due to DB: ensure `MONGODB_URI` points to a test DB or run an in-memory server.
