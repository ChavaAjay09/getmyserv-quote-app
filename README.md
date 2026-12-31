# GetMyServ — Request a Quote App

## Live Demo

- **Frontend (Vercel):** https://getmyserv-quote-app.vercel.app
- **Backend API (Render):** https://getmyserv-api.onrender.com/api/requests
- **GitHub Repository:** https://github.com/ChavaAjay09/getmyserv-quote-app

> Note: The backend runs on Render's free tier, so the first request after idle time may take ~20–40 seconds to wake up.


A full-stack **Request a Quote** web application built with **Next.js (TypeScript)**, **Node.js / Express**, **Prisma ORM**, and **PostgreSQL**.

The application allows users to browse service quote requests, view budgets, filter requests by category, and submit new quote requests with validated inputs.

## Features

- View a list of service quote requests with budget in **AED**, category, city, and live **quote count** (`_count.quotes`).
- Create new quote requests with **Zod** validation and clear inline error messages.
- Filter requests by category.
- Responsive, mobile-first user interface built with Tailwind CSS.
- PostgreSQL database integration using Prisma ORM.
- REST API built with Node.js and Express.
- **3 automated API tests** using Vitest and Supertest.
- Database schema management and sample data seeding using Prisma.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript, Zod |
| Database | PostgreSQL (Neon), Prisma ORM |
| Testing | Vitest, Supertest |
| Validation | Zod |
| Package Manager | npm |

## Project Structure

```text
GetMyServ/
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   └── index.ts
│   ├── tests/
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── .env.local
│   └── package.json
│
└── README.md
```

## Local Setup

Follow these steps to run the application locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL database (or a Neon PostgreSQL connection)
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd GetMyServ
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

#### Configure Environment Variables

Create a `.env` file inside the `backend/` directory.

Add the following configuration:

```env
DATABASE_URL="your_postgresql_connection_string"
PORT=4000
```

Replace `your_postgresql_connection_string` with your actual PostgreSQL database connection string.

#### Database Setup

Push the Prisma schema to the database:

```bash
npx prisma db push
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Seed the database with sample data:

```bash
npx tsx prisma/seed.ts
```

#### Start the Backend Server

```bash
npx tsx src/index.ts
```

The backend server runs on:

```text
http://localhost:4000
```

### 3. Automated Tests

To run the automated API tests:

```bash
cd backend
npx vitest run
```

The project includes **3 automated API tests** using Vitest and Supertest.

### 4. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

#### Configure Environment Variables

Create a `.env.local` file inside the `frontend/` directory.

Add:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

This configures the frontend to communicate with the backend API.

#### Start the Frontend Development Server

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

## Application URLs

| Service | Local URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend | http://localhost:4000 |

## Database

The application uses **PostgreSQL** with **Prisma ORM**.

The database includes:

- `requests` — Stores service quote requests.
- `quotes` — Stores quotes associated with requests.

Prisma is used for database schema management, client generation, and database operations.

The application also uses Prisma's `_count.quotes` functionality to display the live quote count for each request.

## Automated Testing

The backend API is tested using:

- **Vitest** — Test runner.
- **Supertest** — HTTP API testing.

Run the test suite using:

```bash
cd backend
npx vitest run
```

## AI Usage Disclosure

AI tools were used to help scaffold boilerplate code, generate Zod validation schemas, create the test structure, and format the README.

All code, database schema, API behavior, and tests were reviewed, run, and verified locally.

## Future Improvements

- Add user authentication and authorization.
- Implement quote submission and management workflows.
- Improve request search and filtering.
- Add additional automated tests.
- Enhance the user experience with more responsive components.

## Author

**Ajay Chava**

GitHub: [ChavaAjay09](https://github.com/ChavaAjay09)

---
