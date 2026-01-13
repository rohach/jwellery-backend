import Wishlist from "../models/Wishlist.js";

export const addToWishlist = async (req, res) => {
  try {
    const { user } = req;
    const { product } = req.body;
    let wishlist = await Wishlist.findOne({ user: user._id });
    if (!wishlist)
      wishlist = await Wishlist.create({ user: user._id, products: [product] });
    else if (!wishlist.products.includes(product))
      wishlist.products.push(product);
    await wishlist.save();
    res.json(wishlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const { user } = req;
    const { product } = req.body;
    const wishlist = await Wishlist.findOne({ user: user._id });
    if (!wishlist)
      return res.status(404).json({ message: "Wishlist not found" });
    wishlist.products = wishlist.products.filter(
      (p) => p.toString() !== product
    );
    await wishlist.save();
    res.json(wishlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate(
      "products"
    );
    res.json(wishlist || { products: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};
