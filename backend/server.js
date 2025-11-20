import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb+srv://eshop:Satish%4027@cluster0.1thuw.mongodb.net/ecommerceDB?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));

// Sample route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Start server
app.listen(5000, () => {
  console.log("🚀 Server started on port 5000");
});
