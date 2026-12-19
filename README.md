# Bookish — Online Bookstore & Digital Learning Hub

## 1. Project Introduction

**Bookish** is a full-stack online bookstore and digital learning platform built with React, Node.js, Express, and MySQL 8.x (Sequelize ORM). Users can discover free and paid books, search and filter the catalog, create an account, manage a personal reading library, and submit contact inquiries.

## 2. Project Objectives

- Deliver a genuinely functional, secure, and mobile-first online bookstore.
- Use a normalized relational MySQL 8.x schema managed via version-controlled Sequelize migrations and MySQL Workbench.
- Enforce server-side authentication, authorization, rate limiting, and honest payment-state handling.
- Provide a clean, maintainable codebase ready for local demonstration and cloud deployment.

## 3. Features

- **Home & Free Books Showcase (`/`)**: Hero onboarding section and responsive carousel of free books (`GET /book?category=free`).
- **Full Book & Course Catalog (`/courses` & `/course`)**: Live search, category filter pills, price/name sorting, loading skeletons, error retry, and empty states.
- **Book Detail & Reader Preview (`/books/:id`)**: Full book overview, metadata (author, ISBN, published year, page count), sequel/companion recommendations, related category titles, and an interactive 42-line Prologue & Chapter 1 Reader Preview with `A-`/`A`/`A+` font sizing and Paper/Sepia/Night themes.
- **JWT Authentication (`/signup` & Login Modal)**: Bcrypt password hashing (12 rounds), HS256 JWT tokens, protected routes, and session verification (`GET /user/me`).
- **Personal Library (`/library`)**: Protected view of acquired free books (`GET /orders/my`) with atomic free-book acquisition (`POST /orders`) and removal (`DELETE /orders/:id`).
- **Honest Paid Book Order Handling**: Paid books create a `pending` order (`payment_status: "pending"`, `order_status: "pending"`) without granting library access until a real payment gateway is configured.
- **About & Contact (`/about`, `/contact`)**: Platform overview and validated contact form persisted to MySQL (`POST /contact`).
- **Mobile-First Responsive UI & Theme Toggle**: Synchronized Tailwind `dark` class + DaisyUI `data-theme`, mobile search inside the hamburger drawer, and a two-column mobile footer.

## 4. Technology Stack

- **Frontend**: React 18, Vite 5, React Router 6, Tailwind CSS 3, DaisyUI 4, Axios, React Hook Form, React Hot Toast, React Slick
- **Backend**: Node.js (ES Modules), Express 4, Sequelize 6, `mysql2`, `bcryptjs`, `helmet`, `express-rate-limit`, `cors`, `dotenv`
- **Database**: MySQL 8.x (managed via MySQL Server & MySQL Workbench)
- **Testing & Linting**: Node.js built-in test runner (`node:test`), ESLint 9 (flat config)

## 5. Architecture Overview

- **Frontend (`Frontend/`)**: React SPA using a centralized Axios client (`src/lib/api.js`) that attaches `Authorization: Bearer <token>` from `localStorage`. Auth state is managed in `src/context/AuthProvider.jsx`.
- **Backend (`Backend/`)**: Express application factory (`app.js`) + server lifecycle (`index.js`) with Sequelize models (`model/`), controllers (`controller/`), routes (`route/`), security middleware (`middleware/`), migrations (`migrations/`), and seeders (`seeders/`).

## 6. Project Directory Structure

```text
Bookish/
├── Backend/
│   ├── config/database.cjs       # Sequelize CLI environment config
│   ├── controller/               # book, user, order, contact controllers
│   ├── data/                     # catalog_books.json (40 books) & legacy_mongodb_books.json
│   ├── db/sequelize.js           # Sequelize MySQL connection & pool
│   ├── middleware/               # JWT protect, role guard, rate limiters
│   ├── migrations/               # Version-controlled MySQL schema migrations
│   ├── model/                    # Sequelize models & relational associations
│   ├── route/                    # Express routers
│   ├── seeders/                  # Idempotent 40-book demo seeder
│   ├── tests/                    # Backend unit & API tests
│   ├── utils/jwt.js              # HS256 JWT sign/verify helper
│   ├── .env.example
│   ├── .sequelizerc
│   ├── app.js
│   ├── index.js
│   ├── Procfile
│   └── package.json
├── Frontend/
│   ├── public/                   # Static images & logos
│   ├── src/
│   │   ├── components/           # Navbar, Banner, Freebook, Cards, Course, Login, Signup, Logout, Footer
│   │   ├── context/              # AuthProvider & useAuth
│   │   ├── courses/              # Courses page wrapper
│   │   ├── home/                 # Home page wrapper
│   │   ├── lib/api.js            # Axios client
│   │   ├── pages/                # Library, About, Contact, NotFound
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── vercel.json
│   └── package.json
├── .gitignore
└── README.md
```

## 7. Frontend Setup

Open **PowerShell Terminal 1** in `Frontend/`:
```powershell
cd "e:\MERN   Project\Bookish\Frontend"
npm install
Copy-Item .env.example .env
```

## 8. Backend Setup

Open **PowerShell Terminal 2** in `Backend/`:
```powershell
cd "e:\MERN   Project\Bookish\Backend"
npm install
Copy-Item .env.example .env
```
Edit `Backend/.env` and set your MySQL `DB_PASSWORD` and a strong `JWT_SECRET`.

## 9. MySQL Server Installation

1. Download and install **MySQL Community Server 8.x** from the official MySQL Installer for Windows.
2. During setup, configure the `root` password (or create a dedicated `bookish_app` user) and ensure the **MySQL80** Windows service is running on port `3306`.

## 10. MySQL Workbench Setup

1. Open **MySQL Workbench**.
2. Click **+** next to *MySQL Connections* (or use the default Local instance on `127.0.0.1:3306`).
3. Enter username `root` (or your configured user) and test the connection.
4. Once connected, you can inspect all `bookish` tables (`users`, `books`, `orders`, `user_books`, `contacts`), foreign keys, and indexes visually.

## 11. Database Creation

In **MySQL Workbench** (or PowerShell using `mysql.exe`):
```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p -e "CREATE DATABASE IF NOT EXISTS bookish CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

## 12. Environment Variables

### `Backend/.env`
| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Backend HTTP port | `4001` |
| `NODE_ENV` | Runtime environment | `development` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_NAME` | MySQL database name | `bookish` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `your_mysql_password` |
| `DB_LOGGING` | Enable SQL query logs | `false` |
| `JWT_SECRET` | 32+ char HS256 signing secret | `replace-with-strong-secret` |
| `CLIENT_ORIGIN` | Allowed CORS origins (comma-separated) | `http://localhost:5173,http://127.0.0.1:5173` |

### `Frontend/.env`
| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:4001` |

## 13. Database Migrations

In **PowerShell Terminal 2** (`Backend/`):
```powershell
npm run migrate
```
To roll back all migrations if needed:
```powershell
npm run migrate:undo
```

## 14. Seed Commands

Populate the `books` table with 40 distinct demo books across 10 categories (skips automatically if books already exist):
```powershell
npm run seed
```

## 15. How to Start the Application

- **PowerShell Terminal 2 (`Backend/`)**:
  ```powershell
  npm run dev
  ```
  Backend runs at `http://localhost:4001`.
- **PowerShell Terminal 1 (`Frontend/`)**:
  ```powershell
  npm run dev
  ```
  Frontend runs at `http://localhost:5173`.

## 16. How to Run Tests

- **Backend Tests** (`Backend/`):
  ```powershell
  npm test
  ```
- **Frontend Lint & Build** (`Frontend/`):
  ```powershell
  npm run lint
  npm run build
  ```

## 17. Authentication Architecture

- Passwords are hashed with `bcryptjs` (12 salt rounds).
- `POST /user/signup` and `POST /user/login` issue an HS256 JWT signed with `JWT_SECRET` (7-day expiration).
- Protected endpoints (`/user/me`, `/orders/*`) require `Authorization: Bearer <token>`, verified via `protect` middleware (`Backend/middleware/auth.middleware.js`).
- User roles are never accepted from client request bodies (`role` is always initialized to `"user"`).

## 18. API Endpoint Documentation

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | Public | Server & MySQL connectivity check |
| `GET` | `/book` | Public | List books (`?search=`, `?category=`, `?sort=`) |
| `GET` | `/book/:id` | Public | Get single book by ID |
| `POST` | `/user/signup` | Public (Rate Limited) | Register a new user & return JWT |
| `POST` | `/user/login` | Public (Rate Limited) | Authenticate user & return JWT |
| `GET` | `/user/me` | Bearer JWT | Get current user profile |
| `POST` | `/orders` | Bearer JWT | Acquire free book (`201`) or create pending paid order (`202`) |
| `POST` | `/orders/:id/verify` | Bearer JWT | Server-side payment verification (`501` until gateway configured) |
| `GET` | `/orders/my` | Bearer JWT | List authenticated user's `user_books` library |
| `GET` | `/orders/history` | Bearer JWT | List authenticated user's `orders` |
| `DELETE` | `/orders/:id` | Bearer JWT | Remove an entry from the user's library |
| `POST` | `/contact` | Public (Rate Limited) | Submit contact form inquiry |

## 19. Database Schema and Relationships

- **`users`**: `id` (PK), `fullname`, `email` (UNIQUE), `password`, `role`, timestamps.
- **`books`**: `id` (PK), `legacy_id`, `name`, `title`, `author`, `description`, `category` (IDX), `price` (IDX), `is_free` (IDX), `isbn`, `image`, timestamps.
- **`orders`**: `id` (PK), `user_id` (FK -> `users.id`), `book_id` (FK -> `books.id`), `amount`, `payment_status`, `order_status`, `payment_reference`, timestamps.
- **`user_books`**: `id` (PK), `user_id` (FK -> `users.id`), `book_id` (FK -> `books.id`), `order_id` (FK -> `orders.id`), `acquired_via`, timestamps, UNIQUE(`user_id`, `book_id`).
- **`contacts`**: `id` (PK), `name`, `email`, `subject`, `message`, `status`, timestamps.

## 20. Image Sources and Data Seeding Approach

- The 40 demo catalog records in `Backend/data/catalog_books.json` use real book metadata and unique cover image URLs from the **Open Library Covers API** (`https://covers.openlibrary.org/b/id/<cover_id>-L.jpg`), each verified via HTTP `HEAD` requests.
- The 19 legacy MongoDB book records exported prior to migration are preserved in `Backend/data/legacy_mongodb_books.json`.
- `Cards.jsx` includes an `onError` fallback to `/Banner2.png` if an external cover fails to load.

## 21. Security Implementation

- `helmet` HTTP security headers and `x-powered-by` disabled.
- `cors` restricted to `CLIENT_ORIGIN`.
- `express-rate-limit` on `/user/login`, `/user/signup` (20 req / 15 min), `/contact` (10 req / 15 min), and general API (300 req / 15 min).
- JSON body size capped at `256kb`.
- Parameterized Sequelize queries prevent SQL injection.
- Ownership checks (`user_id: req.user.id`) on all `/orders` and `/library` queries.

## 22. Deployment Instructions (MonsterASP.net MySQL + Render)

### Step 1: Create Free MySQL Database on MonsterASP.net
1. Sign up / log in at [MonsterASP.net](https://www.monsterasp.net/).
2. Create a **Free MySQL Database** in your dashboard and note the connection details:
   - **Host**: e.g. `dbXXXX.public.databaseasp.com`
   - **Port**: `3306`
   - **Database Name**: e.g. `dbXXXX`
   - **Username**: e.g. `dbXXXX`
   - **Password**: your MonsterASP MySQL password
3. Run migrations and seed the 40 books from your local PowerShell into MonsterASP.net:
   ```powershell
   cd "e:\MERN   Project\Bookish\Backend"
   $env:DB_HOST="your-monsterasp-host"
   $env:DB_PORT="3306"
   $env:DB_NAME="your-monsterasp-db-name"
   $env:DB_USER="your-monsterasp-user"
   $env:DB_PASSWORD="your-monsterasp-password"
   $env:DB_SSL="false"
   npm run migrate
   npm run seed
   ```
   *(If your MonsterASP.net host requires TLS, set `$env:DB_SSL="true"` and `$env:DB_SSL_REJECT_UNAUTHORIZED="false"`.)*

### Step 2: Deploy Backend Web Service on Render
1. Push your repository to GitHub (`.gitignore` ensures `.env` and `node_modules/` are excluded).
2. In **Render Dashboard** → **New +** → **Web Service** → connect your GitHub repo:
   - **Root Directory**: `Backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/health`
3. Add **Environment Variables** on the Render Backend service:
   - `NODE_ENV` = `production`
   - `PORT` = `4001` *(or leave Render's injected `PORT`)*
   - `DB_HOST` = `<your MonsterASP.net host>`
   - `DB_PORT` = `3306`
   - `DB_NAME` = `<your MonsterASP.net database name>`
   - `DB_USER` = `<your MonsterASP.net username>`
   - `DB_PASSWORD` = `<your MonsterASP.net password>`
   - `DB_SSL` = `false` *(set `true` if SSL is required)*
   - `DB_SSL_REJECT_UNAUTHORIZED` = `false`
   - `DB_LOGGING` = `false`
   - `JWT_SECRET` = `<generate a 64-char random hex string>`
   - `CLIENT_ORIGIN` = `https://your-frontend-service.onrender.com` *(update after Step 3)*
4. Deploy and verify `https://your-backend-service.onrender.com/health` returns `{"status":"ok","db":"connected"}`.

### Step 3: Deploy Frontend Static Site on Render
1. In **Render Dashboard** → **New +** → **Static Site** → connect the same GitHub repo:
   - **Root Directory**: `Frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
2. Add **Environment Variable**:
   - `VITE_API_URL` = `https://your-backend-service.onrender.com`
3. Under **Redirects/Rewrites**, add a Rewrite rule for SPA routing:
   - **Source**: `/*` → **Destination**: `/index.html` → **Action**: `Rewrite`
4. Copy your new Frontend URL (`https://your-frontend-service.onrender.com`) back into the Backend's `CLIENT_ORIGIN` env var on Render and redeploy the Backend.

## 23. Backup and Restoration

In **PowerShell**:
```powershell
# Backup
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqldump.exe" -u root -p bookish > bookish_backup.sql

# Restore
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p bookish < bookish_backup.sql
```

## 24. Known Limitations

- Rate limiting uses `express-rate-limit`'s in-memory store by default; multi-instance production deployments should configure `REDIS_URL` with `rate-limit-redis`.
- Password recovery (forgot/reset password via email) is not implemented.
- Paid book purchases remain in `pending` state until a payment gateway is configured.

## 25. Payment Gateway Configuration Requirements

To enable real paid-book purchases:
1. Configure `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` in `Backend/.env`.
2. Implement Stripe Checkout session creation and webhook signature verification in `Backend/controller/order.controller.js` so `orders.payment_status` transitions to `"paid"` and `user_books` access is granted only after verified webhook confirmation.
