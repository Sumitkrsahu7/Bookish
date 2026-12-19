import express from "express";
import { submitContact } from "../controller/contact.controller.js";
import { contactRateLimiter } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

router.post("/", contactRateLimiter, submitContact);

export default router;
