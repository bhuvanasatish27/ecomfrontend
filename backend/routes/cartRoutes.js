import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// Get cart
router.get("/", async (req, res) => {
  const items = await Cart.find();
  res.json(items);
});

// Add to cart
router.post("/", async (req, res) => {
  const item = new Cart(req.body);
  await item.save();
  res.json({ message: "Added to cart" });
});

// Delete cart item
router.delete("/:id", async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Removed" });
});

export default router;
