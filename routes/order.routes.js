import express from "express";
import { protect } from "../middleware/auth.js";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/order.controller.js";

const router = express.Router();
router.use(protect);

router.post("/", createOrder); // Create order from cart
router.get("/", getMyOrders); // Get all orders of logged-in user
router.get("/:id", getOrderById); // Get single order
router.put("/:id", updateOrderStatus); // Update order status (admin)

export default router;
