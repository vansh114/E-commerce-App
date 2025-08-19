require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectToMongo = require("./utils/db");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");
const errorHandler = require("./middleware/errorHandler");

connectToMongo();
const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: "❌ Internal Server Error: " + err.message,
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("✅ E-Commerce App backend is running");
});

app.listen(port, () => {
  console.log(`✅ E-Commerce App backend listening on port ${port}`);
});
