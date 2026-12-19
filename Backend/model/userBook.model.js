import { DataTypes } from "sequelize";
import { sequelize } from "../db/sequelize.js";

const UserBook = sequelize.define(
  "UserBook",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    book_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    order_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    acquired_via: {
      type: DataTypes.ENUM("free", "purchase"),
      allowNull: false,
      defaultValue: "free",
    },
  },
  {
    tableName: "user_books",
  }
);

export default UserBook;
