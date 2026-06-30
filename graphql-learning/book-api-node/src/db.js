const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS books (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      author VARCHAR(255) NOT NULL,
      published_year INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM books");
  if (rows[0].count === 0) {
    await pool.query(
      `INSERT INTO books (title, author, published_year) VALUES
        ('The Great Gatsby', 'F. Scott Fitzgerald', 1925),
        ('1984', 'George Orwell', 1949),
        ('To Kill a Mockingbird', 'Harper Lee', 1960)`
    );
  }
}

function mapRow(row) {
  if (!row) return null;
  return {
    id: String(row.id),
    title: row.title,
    author: row.author,
    publishedYear: row.published_year,
    createdAt: row.created_at?.toISOString(),
  };
}

async function getAllBooks() {
  const { rows } = await pool.query(
    "SELECT * FROM books ORDER BY id ASC"
  );
  return rows.map(mapRow);
}

async function getBookById(id) {
  const { rows } = await pool.query("SELECT * FROM books WHERE id = $1", [id]);
  return mapRow(rows[0]);
}

async function createBook({ title, author, publishedYear }) {
  const { rows } = await pool.query(
    `INSERT INTO books (title, author, published_year)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [title, author, publishedYear ?? null]
  );
  return mapRow(rows[0]);
}

async function updateBook(id, { title, author, publishedYear }) {
  const { rows } = await pool.query(
    `UPDATE books SET
       title = COALESCE($2, title),
       author = COALESCE($3, author),
       published_year = COALESCE($4, published_year)
     WHERE id = $1
     RETURNING *`,
    [id, title ?? null, author ?? null, publishedYear ?? null]
  );
  return mapRow(rows[0]);
}

async function deleteBook(id) {
  const { rowCount } = await pool.query("DELETE FROM books WHERE id = $1", [id]);
  return rowCount > 0;
}

module.exports = {
  pool,
  initDb,
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
