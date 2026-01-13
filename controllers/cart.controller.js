import Cart from "../models/Cart.js";

export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.product"
    );
    res.json(cart || { items: [], totalAmount: 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { user } = req;
    const { product, quantity, price } = req.body;
    let cart = await Cart.findOne({ user: user._id });
    if (!cart)
      cart = await Cart.create({
        user: user._id,
        items: [{ product, quantity, price }],
        totalAmount: quantity * price,
      });
    else {
      const itemIndex = cart.items.findIndex(
        (i) => i.product.toString() === product
      );
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
        cart.items[itemIndex].price = price;
      } else cart.items.push({ product, quantity, price });
      cart.totalAmount = cart.items.reduce(
        (sum, i) => sum + i.quantity * i.price,
        0
      );
      await cart.save();
    }
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { user } = req;
    const { product } = req.body;
    const cart = await Cart.findOne({ user: user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    cart.items = cart.items.filter((i) => i.product.toString() !== product);
    cart.totalAmount = cart.items.reduce(
      (sum, i) => sum + i.quantity * i.price,
      0
    );
    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const { user } = req;
    const { product, quantity } = req.body;
    const cart = await Cart.findOne({ user: user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    const itemIndex = cart.items.findIndex(
      (i) => i.product.toString() === product
    );
    if (itemIndex === -1)
      return res.status(404).json({ message: "Product not in cart" });
    cart.items[itemIndex].quantity = quantity;
    cart.totalAmount = cart.items.reduce(
      (sum, i) => sum + i.quantity * i.price,
      0
    );
    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};
