import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { createApp } from "../app.js";
import { sequelize } from "../db/sequelize.js";
import { signToken, verifyToken } from "../utils/jwt.js";

dotenv.config();

describe("JWT utilities", () => {
  it("signs and verifies a valid token", () => {
    const token = signToken({ id: 42, role: "user" }, 60);
    const decoded = verifyToken(token);
    assert.equal(decoded.id, 42);
    assert.equal(decoded.role, "user");
  });

  it("rejects a tampered token", () => {
    const token = signToken({ id: 42 }, 60);
    const tampered = token.slice(0, -4) + "xxxx";
    assert.throws(() => verifyToken(tampered));
  });
});

describe("Catalog seed dataset validation", () => {
  it("contains 40 distinct books with unique cover images", () => {
    const catalogPath = path.resolve("data", "catalog_books.json");
    const books = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
    assert.equal(books.length, 40);
    const uniqueImages = new Set(books.map((b) => b.image));
    assert.equal(uniqueImages.size, 40);
    for (const book of books) {
      assert.ok(book.name && book.title && book.author && book.category);
      assert.ok(book.image.startsWith("https://covers.openlibrary.org/"));
      assert.equal(typeof book.price, "number");
      assert.equal(typeof book.is_free, "boolean");
    }
  });
});

describe("Express security & validation middleware", () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createApp();
    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        const addr = server.address();
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await sequelize.close().catch(() => {});
  });

  it("sets Helmet security headers and disables X-Powered-By", async () => {
    const res = await fetch(`${baseUrl}/nonexistent-route`);
    assert.equal(res.status, 404);
    assert.equal(res.headers.get("x-powered-by"), null);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  });

  it("rejects malformed JSON with 400", async () => {
    const res = await fetch(`${baseUrl}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad-json",
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.message, "Malformed JSON payload");
  });

  it("rejects unauthenticated access to protected routes with 401", async () => {
    const resMe = await fetch(`${baseUrl}/user/me`);
    assert.equal(resMe.status, 401);

    const resOrders = await fetch(`${baseUrl}/orders/my`);
    assert.equal(resOrders.status, 401);
  });

  it("validates signup and contact inputs before hitting DB", async () => {
    const badSignup = await fetch(`${baseUrl}/user/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname: "A", email: "invalid", password: "123" }),
    });
    assert.equal(badSignup.status, 400);

    const badContact = await fetch(`${baseUrl}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "bad", subject: "x", message: "short" }),
    });
    assert.equal(badContact.status, 400);
  });
});
