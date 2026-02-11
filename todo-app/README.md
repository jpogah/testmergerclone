# TODO App

A full-stack TODO application built with Next.js, featuring a REST API backed by Prisma and SQLite.

## Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 4
- **ORM:** Prisma 6
- **Database:** SQLite

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

1. Clone the repository and navigate to the project directory:

   ```bash
   cd todo-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run database migrations:

   ```bash
   npx prisma migrate dev
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

The app will be available at [http://localhost:3000](http://localhost:3000).

## Project Structure

```
todo-app/
├── src/
│   ├── app/
│   │   ├── api/todos/          # REST API routes
│   │   │   ├── route.ts        # GET /api/todos, POST /api/todos
│   │   │   └── [id]/
│   │   │       └── route.ts    # GET/PUT/DELETE /api/todos/:id
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── lib/
│   │   └── prisma.ts           # Prisma client singleton
│   └── generated/prisma/       # Generated Prisma client
├── prisma/
│   ├── schema.prisma           # Data model
│   ├── migrations/             # Database migrations
│   └── dev.db                  # SQLite database file
├── package.json
└── tsconfig.json
```

## Data Model

```prisma
model Todo {
  id        Int      @id @default(autoincrement())
  title     String
  completed Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## API Endpoints

### List all todos

```
GET /api/todos
```

Returns all todos ordered by creation date (newest first).

**Response:** `200 OK`

```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "completed": false,
    "createdAt": "2026-02-11T02:56:49.000Z",
    "updatedAt": "2026-02-11T02:56:49.000Z"
  }
]
```

### Create a todo

```
POST /api/todos
```

**Request body:**

```json
{
  "title": "Buy groceries",
  "completed": false
}
```

| Field       | Type    | Required | Default |
|-------------|---------|----------|---------|
| `title`     | string  | Yes      | —       |
| `completed` | boolean | No       | `false` |

**Response:** `201 Created` — returns the created todo object.

### Get a todo

```
GET /api/todos/:id
```

**Response:** `200 OK` — returns the todo object.

### Update a todo

```
PUT /api/todos/:id
```

Supports partial updates — only provided fields are changed.

**Request body:**

```json
{
  "title": "Buy more groceries",
  "completed": true
}
```

**Response:** `200 OK` — returns the updated todo object.

### Delete a todo

```
DELETE /api/todos/:id
```

**Response:** `200 OK`

```json
{
  "message": "Todo deleted"
}
```

### Error responses

All endpoints return errors in this format:

```json
{
  "error": "Error message describing what went wrong"
}
```

| Status | Meaning           |
|--------|-------------------|
| `400`  | Invalid request   |
| `404`  | Todo not found    |
| `500`  | Internal error    |

## Scripts

| Command           | Description              |
|-------------------|--------------------------|
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm start`       | Start production server  |
| `npm run lint`    | Run ESLint               |

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
