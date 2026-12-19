import express from "express";
import {
  acquireBook,
  getMyLibrary,
  getMyOrders,
  removeFromLibrary,
  verifyPayment,
} from "../controller/order.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(protect);
router.post("/", acquireBook);
router.post("/:id/verify", verifyPayment);
router.get("/my", getMyLibrary);
router.get("/history", getMyOrders);
router.delete("/:id", removeFromLibrary);

export default router;
