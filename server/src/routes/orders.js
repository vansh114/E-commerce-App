const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  createAnOrder,
  createOrder,
  getOrders,
  getOrderById,
} = require("../controllers/orderController");

router.use(auth);
router.post("/createanorder", createAnOrder);
router.post("/createorder", createOrder);
router.get("/", getOrders);
router.get("/:id", getOrderById);

module.exports = router;
