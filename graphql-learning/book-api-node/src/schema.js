const typeDefs = `#graphql
  """
  A book in the library catalog.
  """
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
    """Return all books, ordered by id."""
    books: [Book!]!
    """Return a single book by id, or null if not found."""
    book(id: ID!): Book
  }

  type Mutation {
    createBook(input: CreateBookInput!): Book!
    updateBook(id: ID!, input: UpdateBookInput!): Book
    deleteBook(id: ID!): Boolean!
  }
`;

module.exports = typeDefs;
