import User from "./user.model.js";
import Book from "./book.model.js";
import Order from "./order.model.js";
import UserBook from "./userBook.model.js";
import Contact from "./contact.model.js";

User.hasMany(Order, { foreignKey: "user_id", as: "orders" });
Order.belongsTo(User, { foreignKey: "user_id", as: "user" });

Book.hasMany(Order, { foreignKey: "book_id", as: "orders" });
Order.belongsTo(Book, { foreignKey: "book_id", as: "book" });

User.hasMany(UserBook, { foreignKey: "user_id", as: "libraryEntries" });
UserBook.belongsTo(User, { foreignKey: "user_id", as: "user" });

Book.hasMany(UserBook, { foreignKey: "book_id", as: "libraryEntries" });
UserBook.belongsTo(Book, { foreignKey: "book_id", as: "book" });

Order.hasOne(UserBook, { foreignKey: "order_id", as: "libraryEntry" });
UserBook.belongsTo(Order, { foreignKey: "order_id", as: "order" });

export { User, Book, Order, UserBook, Contact };
