import Address from "../models/Address.js";

export const addAddress = async (req, res) => {
  try {
    const { user } = req;
    const address = await Address.create({ user: user._id, ...req.body });
    res.status(201).json(address);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const getAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({
      user: req.user._id,
      isActive: true,
    });
    res.json(addresses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const address = await Address.findOne({
      _id: id,
      user: req.user._id,
      isActive: true,
    });
    if (!address) return res.status(404).json({ message: "Address not found" });
    Object.assign(address, req.body);
    await address.save();
    res.json({
      message: "Address updated successfully",
      updatedAt: address.updatedAt,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const address = await Address.findOne({
      _id: id,
      user: req.user._id,
      isActive: true,
    });
    if (!address) return res.status(404).json({ message: "Address not found" });
    address.isActive = false;
    await address.save();
    res.json({
      message: "Address deleted successfully",
      updatedAt: address.updatedAt,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error, please try again" });
  }
};
