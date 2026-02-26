# Uber_clone — Backend (Node + Express + MongoDB)

**Project Overview**
- **Description:** Backend API for an Uber-like prototype. Implements user and captain (driver) authentication and basic ride-related endpoints, focusing on secure authentication, token handling, and modular controllers/services.

**How It Works**
- **Auth & sessions:** Uses JWTs for authentication. Tokens are generated in `utils/generatedToken.js`, and `Middleware/isLoggedin.js` validates tokens for protected routes. Blacklisted tokens are stored via `Models/blackListed.js` for logout/invalidations.
- **Routes & controllers:** Two main route groups are mounted in `app.js` — `POST /user/*` and `POST /captain/*` (see `routes/userRoutes.js` and `routes/captainRoutes.js`). Controllers live under `controllers/` and implement registration, login, profile, and logout flows.
- **Data layer:** `config/Connecting.js` connects to MongoDB via `mongoose`. User and captain schemas are in `Models/` (`userModel.js`, `captainModel.js`). Password hashing and comparison utilities are provided in `utils/password.js`.

**Endpoints (high level)**
- `POST /user/register` — register a new rider (validates firstname, email, password)
- `POST /user/login` — authenticate rider
- `GET /user/profile` — rider profile (protected)
- `GET /user/logout` — logout and blacklist token
- `POST /captain/register` — register a captain (validates vehicle info and profile fields)
- `POST /captain/login` — authenticate captain
- `GET /captain/profile` — captain profile (protected)
- `GET /captain/logout` — captain logout and blacklist token

**Unique Points**
- **Token blacklisting:** Implements token invalidation on logout to help prevent reuse of tokens.
- **Clear separation of concerns:** Routes, controllers, services, utils and models are modular and easy to extend.
- **Input validation:** Uses `express-validator` on route inputs to enforce basic schema rules.

**Technologies & Tools (from `package.json`)**
- **Languages:** JavaScript (CommonJS), JSON
- **Server:** `node`, `express`
- **Database:** `mongodb` (used via `mongoose`)
- **Auth & Security:** `jsonwebtoken`, `bcrypt` for password hashing, token blacklist model
- **Middleware / utilities:** `cors`, `cookie-parser`, `express-validator`, `dotenv`

**How to Run (local development)**
1. Open a terminal and go to the backend folder:

```powershell
cd Backend
npm install
```

2. Create a `.env` file in `Backend/` with at least the following values:

```text
MONGODB_URI=<your_mongodb_connection_string>
JWT_SECRET=<a_secure_secret>
PORT_NUMBER=3000
```

3. Start the server:

```powershell
node server.js
# or (recommended during development):
npx nodemon server.js
```

4. The server listens on `process.env.PORT_NUMBER` (defaults to `3000` if unset). API routes are mounted at `http://localhost:<PORT_NUMBER>/user` and `http://localhost:<PORT_NUMBER>/captain`.

**Where to look in this repo**
- `app.js` — express app setup and route mounting
- `server.js` — HTTP server entrypoint
- `config/Connecting.js` — MongoDB connection helper
- `controllers/` — route handlers (`authControllers.js`, `captainController.js`)
- `Services/` — user/captain creation helpers
- `Middleware/isLoggedin.js` — JWT verification and role-based checks
- `Models/` — Mongoose schemas (`userModel.js`, `captainModel.js`, `blackListed.js`)
- `utils/` — `generatedToken.js` and `password.js`

**Notes & Next Steps**
- Add a `start` or `dev` script to `Backend/package.json` for convenience (for example, `nodemon server.js`).
- Consider adding rate limiting, request logging, and test coverage for key auth flows.
