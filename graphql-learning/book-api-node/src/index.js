const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
require("dotenv").config();

const typeDefs = require("./schema");
const resolvers = require("./resolvers");
const { initDb } = require("./db");

async function startServer() {
  await initDb();

  const app = express();
  const port = process.env.PORT || 4000;

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    formatError: (formattedError) => {
      if (process.env.NODE_ENV === "production") {
        delete formattedError.extensions?.exception;
      }
      return formattedError;
    },
  });

  await server.start();

  app.use(
    "/graphql",
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => ({
        // Attach auth user here in a real app: user: await getUser(req)
        headers: req.headers,
      }),
    })
  );

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.listen(port, () => {
    console.log(`GraphQL server ready at http://localhost:${port}/graphql`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
