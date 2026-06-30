const { GraphQLError } = require("graphql");
const db = require("./db");

const resolvers = {
  Query: {
    books: () => db.getAllBooks(),
    book: (_parent, { id }) => db.getBookById(id),
  },

  Mutation: {
    createBook: async (_parent, { input }) => {
      return db.createBook(input);
    },

    updateBook: async (_parent, { id, input }) => {
      const book = await db.updateBook(id, input);
      if (!book) {
        throw new GraphQLError(`Book with id ${id} not found`, {
          extensions: { code: "NOT_FOUND" },
        });
      }
      return book;
    },

    deleteBook: async (_parent, { id }) => {
      const deleted = await db.deleteBook(id);
      if (!deleted) {
        throw new GraphQLError(`Book with id ${id} not found`, {
          extensions: { code: "NOT_FOUND" },
        });
      }
      return true;
    },
  },
};

module.exports = resolvers;
