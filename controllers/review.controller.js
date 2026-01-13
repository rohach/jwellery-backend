import Review from "../models/Review.js";
import Product from "../models/Products.js"; // Ensure the model is imported

// ========================
// Create a review (user)
// ========================
export const createReview = async (req, res) => {
  try {
    const { product, rating, comment } = req.body;

    // Validate input
    if (!product || !rating || !comment) {
      return res
        .status(400)
        .json({ message: "Product, rating, and comment are required" });
    }

    // Check if product exists
    const existingProduct = await Product.findById(product);
    if (!existingProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Create review
    const review = await Review.create({
      user: req.user._id,
      product,
      rating,
      comment,
    });

    // Populate user and product before sending response
    await review.populate("user", "name email").populate("product", "name");

    res.status(201).json(review);
  } catch (err) {
    console.error("Create Review Error:", err.message);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

// ========================
// Get all approved reviews for a product
// ========================
export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    // Check if product exists
    const existingProduct = await Product.findById(productId);
    if (!existingProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Find approved reviews
    const reviews = await Review.find({ product: productId, isApproved: true })
      .populate("user", "name email")
      .populate("product", "name")
      .sort({ createdAt: -1 }); // latest first

    res.json(reviews);
  } catch (err) {
    console.error("Get Product Reviews Error:", err.message);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

// ========================
// Admin: Approve or reject a review
// ========================
export const updateReviewApproval = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing" });
    }

    const { id } = req.params;
    const { isApproved } = req.body;

    if (typeof isApproved !== "boolean") {
      return res.status(400).json({ message: "isApproved must be a boolean" });
    }

    const review = await Review.findById(id);
    if (!review) return res.status(404).json({ message: "Review not found" });

    review.isApproved = isApproved;
    await review.save();

    // Populate both fields at once
    await review.populate([
      { path: "user", select: "name email" },
      { path: "product", select: "name" },
    ]);

    res.json(review);
  } catch (err) {
    console.error("Update Review Approval Error:", err.message);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

// ========================
// Admin: Get all reviews (approved or pending)
// ========================
export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("user", "name email")
      .populate("product", "name")
      .sort({ createdAt: -1 }); // latest first

    res.json(reviews);
  } catch (err) {
    console.error("Get All Reviews Error:", err.message);
    res.status(500).json({ message: "Server error, please try again" });
  }
};
