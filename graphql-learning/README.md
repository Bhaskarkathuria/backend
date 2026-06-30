# GraphQL Learning Guide — One Week Curriculum

A structured path from GraphQL fundamentals to a production-style book management API in **Node.js** and **Spring Boot**, with PostgreSQL and testing.

---

## Week-at-a-Glance

| Day | Topic | Outcome |
|-----|-------|---------|
| **Day 1** | Introduction & core concepts | Understand queries, mutations, subscriptions, and GraphQL vs REST |
| **Day 2** | Schema design | Write SDL (Schema Definition Language) and map types to objects |
| **Day 3** | Node.js server + resolvers | Run a working GraphQL server with Apollo |
| **Day 4** | Spring Boot server + resolvers | Same schema in Java with Spring GraphQL |
| **Day 5** | PostgreSQL integration | CRUD through resolvers / data fetchers |
| **Day 6** | Testing & tooling | GraphiQL, Postman, and automated tests |
| **Day 7** | Advanced topics + capstone | Caching, errors, subscriptions; complete book API |

---

## Day 1 — Introduction to GraphQL

### What is GraphQL?

GraphQL is a **query language for APIs** and a **runtime** that fulfills those queries against your data. Facebook open-sourced it in 2015. Unlike REST, where each endpoint returns a fixed shape, GraphQL lets the **client specify exactly what fields it needs** in a single request.

### GraphQL vs REST

| Aspect | REST | GraphQL |
|--------|------|---------|
| Endpoints | Many URLs (`/books`, `/books/1`, `/authors/5`) | One endpoint (`/graphql`) |
| Response shape | Server decides | Client decides (field selection) |
| Over-fetching | Common (get full object when you need one field) | Avoided |
| Under-fetching | Multiple round-trips | Single request with nested data |
| Versioning | `/v1`, `/v2` URLs | Evolve schema with deprecations |
| Caching | HTTP caching works naturally | Needs tools (Apollo Cache, etc.) |
| File uploads | Straightforward | Requires extensions (multipart) |

**When GraphQL shines:** mobile apps, complex UIs, microservices aggregation (federation), teams where frontend and backend evolve independently.

**When REST is fine:** simple CRUD, heavy caching needs, public APIs with stable contracts.

### Core Operations

1. **Query** — Read data (like `GET`). Cannot change server state.
2. **Mutation** — Write data (like `POST`/`PUT`/`DELETE`).
3. **Subscription** — Real-time stream of updates over WebSockets.

### Example Query

```graphql
query GetBook {
  book(id: "1") {
    title
    author
    publishedYear
  }
}
```

Response:

```json
{
  "data": {
    "book": {
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "publishedYear": 1925
    }
  }
}
```

### Key Concepts

- **Schema** — Contract between client and server (types, queries, mutations).
- **Type system** — `String`, `Int`, `Boolean`, `ID`, custom object types, `input` types for mutations.
- **Resolvers** — Functions that fetch data for each field.
- **Introspection** — GraphQL can describe its own schema (powers GraphiQL autocomplete).

---

## Day 2 — Defining a GraphQL Schema

### Schema Definition Language (SDL)

```graphql
type Book {
  id: ID!
  title: String!
  author: String!
  publishedYear: Int
  createdAt: String
}

input CreateBookInput {
  title: String!
  author: String!
  publishedYear: Int
}

input UpdateBookInput {
  title: String
  author: String
  publishedYear: Int
}

type Query {
  books: [Book!]!
  book(id: ID!): Book
}

type Mutation {
  createBook(input: CreateBookInput!): Book!
  updateBook(id: ID!, input: UpdateBookInput!): Book
  deleteBook(id: ID!): Boolean!
}
```

### Type Modifiers

- `String` — nullable
- `String!` — non-null (required in responses)
- `[Book!]!` — non-null list of non-null books

### Mapping to JavaScript

```javascript
// A resolver returns a plain object matching the type fields
{ id: "1", title: "1984", author: "George Orwell", publishedYear: 1949 }
```

### Mapping to Java

```java
public record Book(Long id, String title, String author, Integer publishedYear, String createdAt) {}
```

Spring GraphQL maps `Book` GraphQL type → `com.example.bookapi.model.Book` Java class automatically when field names match.

---

## Day 3 — Node.js GraphQL Server

See the runnable project in [`book-api-node/`](./book-api-node/).

### Dependencies

```bash
npm install @apollo/server graphql express cors dotenv pg
npm install -D nodemon
```

| Package | Purpose |
|---------|---------|
| `@apollo/server` | GraphQL server implementation |
| `graphql` | Core GraphQL engine |
| `express` | HTTP server |
| `pg` | PostgreSQL client |

### Minimal Server Flow

```
Client → POST /graphql → Apollo Server → Resolvers → Database → JSON response
```

### Run the Node example

```bash
cd book-api-node
cp .env.example .env   # edit DATABASE_URL if needed
npm install
npm run dev
```

Open http://localhost:4000/graphql for Apollo Sandbox (interactive IDE).

---

## Day 4 — Spring Boot GraphQL Server

See [`book-api-spring/`](./book-api-spring/).

### Maven Dependencies (`pom.xml`)

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-graphql</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
</dependency>
```

### Configuration

`application.properties`:

```properties
spring.graphql.graphiql.enabled=true
spring.graphql.schema.locations=classpath:graphql/
spring.datasource.url=jdbc:postgresql://localhost:5432/bookdb
spring.datasource.username=postgres
spring.datasource.password=postgres
spring.jpa.hibernate.ddl-auto=update
```

### Schema Location

Place `schema.graphqls` under `src/main/resources/graphql/`.

### Resolvers in Spring = `@QueryMapping` / `@MutationMapping`

Spring calls these **controller methods** based on operation names:

```java
@QueryMapping
public List<Book> books() { ... }

@MutationMapping
public Book createBook(@Argument CreateBookInput input) { ... }
```

Run: `./mvnw spring-boot:run` → http://localhost:8080/graphiql

---

## Day 5 — Connecting to PostgreSQL

### Node.js (`pg` pool)

```javascript
const { Pool } = require("pg");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function getAllBooks() {
  const { rows } = await pool.query("SELECT * FROM books ORDER BY id");
  return rows;
}
```

### Spring Boot (JPA)

```java
@Entity
@Table(name = "books")
public class Book {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  private String title;
  // ...
}

public interface BookRepository extends JpaRepository<Book, Long> {}
```

### CRUD Mapping

| Operation | GraphQL | SQL |
|-----------|---------|-----|
| Read all | `books` query | `SELECT * FROM books` |
| Read one | `book(id)` query | `SELECT * FROM books WHERE id = $1` |
| Create | `createBook` mutation | `INSERT INTO books ...` |
| Update | `updateBook` mutation | `UPDATE books SET ... WHERE id = $1` |
| Delete | `deleteBook` mutation | `DELETE FROM books WHERE id = $1` |

### Setup PostgreSQL locally

```bash
docker run --name bookdb -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=bookdb -p 5432:5432 -d postgres:16
```

---

## Day 6 — Testing GraphQL APIs

### GraphiQL / Apollo Sandbox

Built into both example projects. Features:

- Autocomplete from schema introspection
- Query history
- Variables panel for parameterized queries

### Postman

1. Create a **POST** request to `http://localhost:4000/graphql`
2. Headers: `Content-Type: application/json`
3. Body (raw JSON):

```json
{
  "query": "query { books { id title author } }"
}
```

For mutations with variables:

```json
{
  "query": "mutation Create($input: CreateBookInput!) { createBook(input: $input) { id title } }",
  "variables": {
    "input": { "title": "Dune", "author": "Frank Herbert", "publishedYear": 1965 }
  }
}
```

### cURL

```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ books { id title } }"}'
```

### What to Test

- Happy path queries and mutations
- Invalid IDs (null vs error)
- Missing required fields (validation errors)
- Nested selections
- Authorization (if added later)

---

## Day 7 — Advanced Topics

### 1. Data Caching

**Server-side:** DataLoader batches N+1 queries into one DB call.

```javascript
const DataLoader = require("dataloader");
const bookLoader = new DataLoader(async (ids) => {
  const { rows } = await pool.query("SELECT * FROM books WHERE id = ANY($1)", [ids]);
  const map = new Map(rows.map((r) => [r.id, r]));
  return ids.map((id) => map.get(id));
});
```

**Client-side:** Apollo Client normalized cache stores entities by `id`.

### 2. Error Handling

GraphQL always returns HTTP 200 with errors in the body (usually):

```json
{
  "data": { "book": null },
  "errors": [
    {
      "message": "Book not found",
      "path": ["book"],
      "extensions": { "code": "NOT_FOUND" }
    }
  ]
}
```

**Best practices:**

- Use `extensions.code` for machine-readable errors
- Don't leak stack traces in production
- Partial data: some fields succeed, others fail (`path` shows where)

In Apollo Server:

```javascript
throw new GraphQLError("Book not found", {
  extensions: { code: "NOT_FOUND", http: { status: 404 } },
});
```

### 3. Subscriptions (Real-Time)

Subscriptions use **WebSockets**. Client subscribes to events; server publishes when data changes.

```graphql
type Subscription {
  bookAdded: Book!
}
```

Node.js uses `graphql-ws` with Apollo Server. Spring Boot supports subscriptions via WebSocket STOMP or RSocket.

**Use cases:** live feeds, chat, notifications, collaborative editing.

### 4. Security Checklist

- Depth limiting (prevent deeply nested queries)
- Query complexity analysis
- Rate limiting
- Authentication on resolvers (check context.user)
- Disable introspection in production if needed

---

## Practical Capstone — Book Management System

Both example projects implement the same API:

### Queries

```graphql
# List all books
query {
  books {
    id
    title
    author
    publishedYear
  }
}

# Get one book
query {
  book(id: "1") {
    title
    author
  }
}
```

### Mutations

```graphql
mutation {
  createBook(input: {
    title: "The Hobbit"
    author: "J.R.R. Tolkien"
    publishedYear: 1937
  }) {
    id
    title
  }
}

mutation {
  updateBook(id: "1", input: { title: "Updated Title" }) {
    id
    title
  }
}

mutation {
  deleteBook(id: "1")
}
```

---

## Architecture Diagram

```
┌─────────────┐     POST /graphql      ┌──────────────────┐
│   Client    │ ──────────────────────▶│  GraphQL Server  │
│ (React/etc) │◀────────────────────── │ (Apollo/Spring)  │
└─────────────┘     JSON { data }      └────────┬─────────┘
                                                │
                                    Resolvers / @QueryMapping
                                                │
                                                ▼
                                       ┌────────────────┐
                                       │   PostgreSQL   │
                                       │  books table   │
                                       └────────────────┘
```

---

## Next Steps After This Week

1. Add authentication (JWT in GraphQL context)
2. Learn **Apollo Federation** for microservices
3. Explore **GraphQL Code Generator** for typed clients
4. Read the official spec: https://spec.graphql.org/
5. Compare **Relay** vs **Apollo Client** on the frontend
