import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Add one-time products (only first time)
router.get("/seed", async (req, res) => {
  await Product.insertMany([
    { name: "Shirt", price: 499, category: "Clothing", image: "shirt.jpg" },
    { name: "Shoes", price: 999, category: "Footwear", image: "shoes.jpg" },
    { name: "Watch", price: 1499, category: "Accessories", image: "watch.jpg" }
  ]);

  res.send("Products added");
});

export default router;
