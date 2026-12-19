import dotenv from "dotenv";
import { createApp } from "./app.js";
import { connectDatabase, sequelize } from "./db/sequelize.js";
import "./model/index.js";

dotenv.config();

const PORT = Number(process.env.PORT || 4001);

async function startServer() {
  if (
    process.env.NODE_ENV === "production" &&
    (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)
  ) {
    console.error("Error: Strong JWT_SECRET (32+ chars) is required in production.");
    process.exit(1);
  }

  try {
    await connectDatabase();
    console.log("Connected to MySQL database");
  } catch (error) {
    console.error("MySQL connection error:", error.message);
    process.exit(1);
  }

  const app = createApp();
  const server = app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });

  const shutdown = async (signal) => {
    console.log(`Received ${signal}. Closing server gracefully...`);
    server.close(async () => {
      try {
        await sequelize.close();
      } catch {
        // ignore close errors
      }
      process.exit(0);
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

startServer();
