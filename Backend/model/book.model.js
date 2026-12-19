import { DataTypes } from "sequelize";
import { sequelize } from "../db/sequelize.js";

const Book = sequelize.define(
  "Book",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    legacy_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: "Bookish Editorial",
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.0,
    },
    is_free: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    isbn: {
      type: DataTypes.STRING(32),
      allowNull: true,
    },
    prologue: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },
    sequel: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    published_year: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    pages: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
  },
  {
    tableName: "books",
  }
);

export default Book;
