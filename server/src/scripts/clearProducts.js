require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");
const connectToMongo = require("../utils/db");

const clearProducts = async () => {
  try {
    console.log("🗑️  Starting product cleanup...");

    await connectToMongo();

    const result = await Product.deleteMany({});
    console.log(`✅ Successfully deleted ${result.deletedCount} products`);
  } catch (error) {
    console.error("❌ Error clearing products:", error);
  } finally {
    mongoose.connection.close();
    console.log("🔐 Database connection closed");
  }
};

if (require.main === module) {
  clearProducts();
}

module.exports = clearProducts;
