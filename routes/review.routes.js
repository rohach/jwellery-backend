import express from "express";
import { protect } from "../middleware/auth.js";
import {
  createReview,
  getProductReviews,
  updateReviewApproval,
  getAllReviews,
} from "../controllers/review.controller.js";

const router = express.Router();

router.use(protect);

// User routes
router.post("/", createReview); // Add review
router.get("/product/:productId", getProductReviews); // Get reviews for a product

// Admin routes
router.get("/", getAllReviews); // Get all reviews
router.put("/:id/approve", updateReviewApproval); // Approve / reject a review

export default router;
