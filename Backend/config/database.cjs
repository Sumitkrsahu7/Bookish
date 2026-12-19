require("dotenv").config();

const useSsl = process.env.DB_SSL === "true";

const common = {
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "bookish",
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  dialect: "mysql",
  logging: process.env.DB_LOGGING === "true" ? console.log : false,
  dialectOptions: useSsl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false",
        },
      }
    : {},
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};

module.exports = {
  development: common,
  test: {
    ...common,
    database: process.env.DB_TEST_NAME || process.env.DB_NAME || "bookish_test",
  },
  production: {
    ...common,
    logging: false,
  },
};
