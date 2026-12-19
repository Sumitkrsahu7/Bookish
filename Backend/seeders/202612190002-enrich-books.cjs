"use strict";

const fs = require("node:fs");
const path = require("node:path");

module.exports = {
  async up(queryInterface) {
    const catalogPath = path.resolve(__dirname, "..", "data", "catalog_books.json");
    const books = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

    for (const book of books) {
      await queryInterface.sequelize.query(
        `UPDATE books
         SET description = ?, prologue = ?, sequel = ?, published_year = ?, pages = ?, updated_at = NOW()
         WHERE name = ?`,
        {
          replacements: [
            book.description || null,
            book.prologue || null,
            book.sequel || null,
            book.published_year || null,
            book.pages || null,
            book.name,
          ],
        }
      );
    }
  },

  async down() {
    // Non-destructive enrichment seeder
  },
};
