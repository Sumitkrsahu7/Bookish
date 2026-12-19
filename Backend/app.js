import express from "express";
import cors from "cors";
import helmet from "helmet";
import { sequelize } from "./db/sequelize.js";
import { apiRateLimiter } from "./middleware/rateLimit.middleware.js";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";
import orderRoute from "./route/order.route.js";
import contactRoute from "./route/contact.route.js";

export function createApp() {
  const app = express();

  // Required behind Render / reverse proxies so express-rate-limit reads client IP safely
  app.set("trust proxy", 1);

  const allowedOrigins = (
    process.env.CLIENT_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173"
  )
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  app.disable("x-powered-by");

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error("Not allowed by CORS"));
      },
      credentials: true,
    })
  );

  app.use(express.json({ limit: "256kb" }));
  app.use(apiRateLimiter);

  app.get("/health", async (req, res) => {
    try {
      await sequelize.authenticate();
      return res.status(200).json({ status: "ok", db: "connected" });
    } catch {
      return res.status(503).json({ status: "degraded", db: "disconnected" });
    }
  });

  app.use("/book", bookRoute);
  app.use("/user", userRoute);
  app.use("/orders", orderRoute);
  app.use("/contact", contactRoute);

  app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
  });

  app.use((err, req, res, _next) => {
    if (err?.message === "Not allowed by CORS") {
      return res.status(403).json({ message: "CORS origin not allowed" });
    }
    if (err?.type === "entity.parse.failed") {
      return res.status(400).json({ message: "Malformed JSON payload" });
    }
    if (err?.type === "entity.too.large") {
      return res.status(413).json({ message: "Request payload too large" });
    }
    console.error("Unhandled error:", err?.message || err);
    return res.status(500).json({ message: "Internal server error" });
  });

  return app;
}
