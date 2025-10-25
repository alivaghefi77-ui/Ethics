## 🔐 JWT Guardian — Secure Authentication System

Human-friendly, production-ready authentication for Node.js using Express, JWT, and MongoDB. Includes registration, login, access/refresh tokens, secure middleware, and a clean test suite.

See `docs/USER_MANUAL.md` for a full user manual with installation, configuration, API examples, testing, and deployment guidance.

### ✨ What you get
- **Registration & login** with secure password hashing
- **JWT-based auth** with short-lived access tokens
- **Refresh tokens** with rotation best practices
- **Protected routes** via lightweight middleware
- **Rate limiting** to slow brute-force attacks
- **Clean logging & errors** (Morgan + centralized handling)
- **Comprehensive tests** to keep things stable

---

## 🚀 Quickstart

1) Install dependencies
```bash
npm install
```

2) Configure environment variables (copy and edit)
```bash
cp .env.example .env
```
Set the following in `.env`:
- `PORT` — Server port (default: 3000)
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — Secret for access JWTs
- `JWT_REFRESH_SECRET` — Secret for refresh JWTs

3) Ensure MongoDB is running or point `MONGODB_URI` to your instance.

4) Start the server
```bash
# Development
npm run dev

# Production
npm start
```

---

## 🧪 Tests
```bash
npm test
```

---

## 📡 API Overview

### Public
- `POST /api/auth/register` — Create an account
  - Body
    ```json
    {
      "email": "user@example.com",
      "password": "password123"
    }
    ```
  - cURL
    ```bash
    curl -X POST http://localhost:3000/api/auth/register \
      -H "Content-Type: application/json" \
      -d '{"email":"user@example.com","password":"password123"}'
    ```

- `POST /api/auth/login` — Get access and refresh tokens
  - Body
    ```json
    {
      "email": "user@example.com",
      "password": "password123"
    }
    ```
  - Response (example)
    ```json
    {
      "accessToken": "<jwt>",
      "refreshToken": "<jwt>"
    }
    ```
  - cURL
    ```bash
    curl -X POST http://localhost:3000/api/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"user@example.com","password":"password123"}'
    ```

- `POST /api/auth/refresh-token` — Rotate refresh token and issue new access token
  - Body
    ```json
    {
      "refreshToken": "<jwt>"
    }
    ```
  - cURL
    ```bash
    curl -X POST http://localhost:3000/api/auth/refresh-token \
      -H "Content-Type: application/json" \
      -d '{"refreshToken":"<jwt>"}'
    ```

### Protected
- `GET /api/auth/protected` — Example secured route
  - Header: `Authorization: Bearer <access-jwt>`
  - cURL
    ```bash
    curl http://localhost:3000/api/auth/protected \
      -H "Authorization: Bearer <access-jwt>"
    ```

---

## 🛡️ Security Highlights
- **bcrypt hashing** for passwords
- **Short-lived access tokens** and **rotating refresh tokens**
- **Rate limiting** to reduce brute-force attempts
- **CORS enabled** with sensible defaults
- **Centralized error handling** and structured logs

---

## 🔧 Project Scripts
- `npm run dev` — Start in development mode
- `npm start` — Start in production mode
- `npm test` — Run tests

---

## 🧠 Author & Maintainer
**Ali Vaghefi** — Backend & Network Security Engineer  
🛡️ Passionate about secure software, DevSecOps, and ethical development.  
📬 [LinkedIn](Deactivated for a while ) | [GitHub](https://github.com/alivaghefi77-ui)

---

## 📘 Need more?
Check the full guide in `docs/USER_MANUAL.md` for detailed configuration, advanced topics, and deployment tips.