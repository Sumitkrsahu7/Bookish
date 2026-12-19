import { Op, fn, col, where } from "sequelize";
import { Book } from "../model/index.js";

function formatBook(book) {
  const data = book.toJSON();
  return {
    ...data,
    _id: data.id,
    price: Number(data.price),
  };
}

export const getBook = async (req, res) => {
  try {
    const { search, category, sort } = req.query;
    const conditions = [];

    if (
      typeof category === "string" &&
      category.trim() &&
      category.trim().toLowerCase() !== "all"
    ) {
      const cat = category.trim().toLowerCase();
      if (cat === "free") {
        conditions.push({
          [Op.or]: [
            { is_free: true },
            where(fn("LOWER", col("category")), "free"),
          ],
        });
      } else {
        conditions.push(where(fn("LOWER", col("category")), cat));
      }
    }

    if (typeof search === "string" && search.trim()) {
      const pattern = `%${search.trim().toLowerCase()}%`;
      conditions.push({
        [Op.or]: [
          where(fn("LOWER", col("name")), { [Op.like]: pattern }),
          where(fn("LOWER", col("title")), { [Op.like]: pattern }),
          where(fn("LOWER", col("author")), { [Op.like]: pattern }),
          where(fn("LOWER", col("category")), { [Op.like]: pattern }),
        ],
      });
    }

    let order = [["id", "ASC"]];
    if (sort === "price_asc") order = [["price", "ASC"]];
    else if (sort === "price_desc") order = [["price", "DESC"]];
    else if (sort === "name_asc") order = [["name", "ASC"]];
    else if (sort === "newest") order = [["created_at", "DESC"]];

    const books = await Book.findAll({
      where: conditions.length > 0 ? { [Op.and]: conditions } : undefined,
      order,
    });

    return res.status(200).json(books.map(formatBook));
  } catch (error) {
    console.error("Get books error:", error.message);
    return res.status(500).json({ message: "Failed to fetch books" });
  }
};

export const getBookById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid book ID" });
    }

    const book = await Book.findByPk(id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(formatBook(book));
  } catch (error) {
    console.error("Get book by ID error:", error.message);
    return res.status(500).json({ message: "Failed to fetch book" });
  }
};
