"use strict";

const fs = require("node:fs");
const path = require("node:path");

module.exports = {
  async up(queryInterface) {
    const [rows] = await queryInterface.sequelize.query(
      "SELECT COUNT(*) AS count FROM books;"
    );
    if (Number(rows[0]?.count || 0) > 0) {
      console.log("Books table already populated. Skipping initial seed.");
      return;
    }

    const catalogPath = path.resolve(__dirname, "..", "data", "catalog_books.json");
    const books = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
    const now = new Date();

    const records = books.map((book) => ({
      name: book.name,
      title: book.title,
      author: book.author || "Bookish Editorial",
      description: book.description || null,
      category: book.category,
      price: book.price,
      is_free: Boolean(book.is_free),
      isbn: book.isbn || null,
      prologue: book.prologue || null,
      sequel: book.sequel || null,
      published_year: book.published_year || null,
      pages: book.pages || null,
      image: book.image,
      created_at: now,
      updated_at: now,
    }));

    await queryInterface.bulkInsert("books", records);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("books", null, {});
  },
};
