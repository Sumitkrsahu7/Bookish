import { sequelize } from "../db/sequelize.js";
import { Book, Order, UserBook } from "../model/index.js";

export const acquireBook = async (req, res) => {
  try {
    const bookId = Number(req.body.bookId);
    if (!Number.isInteger(bookId) || bookId <= 0) {
      return res.status(400).json({ message: "Valid bookId is required" });
    }

    const book = await Book.findByPk(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const existingOwned = await UserBook.findOne({
      where: { user_id: req.user.id, book_id: book.id },
    });
    if (existingOwned) {
      return res.status(200).json({
        message: "Book is already in your library",
        libraryEntry: existingOwned,
        alreadyOwned: true,
        paymentRequired: false,
      });
    }

    const bookPrice = Number(book.price);
    const isFreeBook = Boolean(book.is_free) || bookPrice === 0;

    // Paid books cannot be marked completed without server-side payment gateway verification
    if (!isFreeBook) {
      const [pendingOrder] = await Order.findOrCreate({
        where: {
          user_id: req.user.id,
          book_id: book.id,
          payment_status: "pending",
        },
        defaults: {
          user_id: req.user.id,
          book_id: book.id,
          amount: bookPrice,
          payment_status: "pending",
          order_status: "pending",
        },
      });

      return res.status(202).json({
        message:
          "Order created in pending state. Payment gateway integration is required to complete paid purchases.",
        order: pendingOrder,
        alreadyOwned: false,
        paymentRequired: true,
      });
    }

    // Free book: record completed free order and grant library access atomically
    const result = await sequelize.transaction(async (t) => {
      const order = await Order.create(
        {
          user_id: req.user.id,
          book_id: book.id,
          amount: 0,
          payment_status: "free",
          order_status: "completed",
        },
        { transaction: t }
      );

      const libraryEntry = await UserBook.create(
        {
          user_id: req.user.id,
          book_id: book.id,
          order_id: order.id,
          acquired_via: "free",
        },
        { transaction: t }
      );

      return { order, libraryEntry };
    });

    return res.status(201).json({
      message: `"${book.name}" added to your library`,
      order: result.order,
      libraryEntry: result.libraryEntry,
      alreadyOwned: false,
      paymentRequired: false,
    });
  } catch (error) {
    console.error("Acquire book error:", error.message);
    return res.status(500).json({ message: "Failed to process book request" });
  }
};

export const verifyPayment = async (req, res) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(501).json({
      message:
        "Payment gateway is not configured on this server. Paid purchases cannot be verified.",
    });
  }

  return res.status(501).json({
    message: "Server-side payment webhook verification must be used to complete orders.",
  });
};

export const getMyLibrary = async (req, res) => {
  try {
    const entries = await UserBook.findAll({
      where: { user_id: req.user.id },
      include: [{ model: Book, as: "book" }],
      order: [["created_at", "DESC"]],
    });

    const formatted = entries.map((entry) => {
      const json = entry.toJSON();
      return {
        ...json,
        _id: json.id,
        book: json.book
          ? {
              ...json.book,
              _id: json.book.id,
              price: Number(json.book.price),
            }
          : null,
      };
    });

    return res.status(200).json(formatted);
  } catch (error) {
    console.error("Get my library error:", error.message);
    return res.status(500).json({ message: "Failed to load your library" });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: req.user.id },
      include: [{ model: Book, as: "book" }],
      order: [["created_at", "DESC"]],
    });
    return res.status(200).json(orders);
  } catch (error) {
    console.error("Get my orders error:", error.message);
    return res.status(500).json({ message: "Failed to load orders" });
  }
};

export const removeFromLibrary = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid library entry ID" });
    }

    const deletedCount = await UserBook.destroy({
      where: { id, user_id: req.user.id },
    });

    if (!deletedCount) {
      return res.status(404).json({ message: "Library item not found" });
    }

    return res.status(200).json({ message: "Removed from your library" });
  } catch (error) {
    console.error("Remove library item error:", error.message);
    return res.status(500).json({ message: "Failed to remove item" });
  }
};
