const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

exports.createAnOrder = async (req, res, next) => {
  try {
    const { productId, quantity = 1, shippingAddress, paymentInfo } = req.body;

    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: "Product not found or inactive",
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: "Insufficient stock",
      });
    }

    const totalAmount = quantity * product.price;

    const order = new Order({
      user: req.user,
      items: [
        {
          product: product._id,
          name: product.name,
          image: product.images[0],
          price: product.price,
          quantity,
        },
      ],
      shippingAddress,
      paymentInfo: {
        method: paymentInfo.method,
        status: paymentInfo.method === "cod" ? "pending" : "completed",
      },
      totalAmount,
      orderStatus: paymentInfo.method === "cod" ? "confirmed" : "pending",
    });

    await order.save();

    await Product.findByIdAndUpdate(productId, {
      $inc: { stock: -quantity },
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    next(err);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentInfo } = req.body;

    const cart = await Cart.findOne({ user: req.user }).populate(
      "items.product"
    );
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty" });
    }

    for (let item of cart.items) {
      if (item.product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.product.name}`,
        });
      }
    }

    const orderItems = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      image: item.product.images[0],
      price: item.price,
      quantity: item.quantity,
    }));

    const paymentStatus =
      paymentInfo.method === "cod" ? "pending" : "completed";

    const order = new Order({
      user: req.user,
      items: orderItems,
      shippingAddress,
      paymentInfo: {
        method: paymentInfo.method,
        status: paymentStatus,
      },
      totalAmount: cart.totalAmount,
      orderStatus: paymentInfo.method === "cod" ? "confirmed" : "pending",
    });

    await order.save();

    for (let item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity },
      });
    }

    await Cart.findOneAndUpdate(
      { user: req.user },
      { items: [], totalAmount: 0 }
    );

    res
      .status(201)
      .json({ success: true, message: "Order created successfully", order });
  } catch (err) {
    next(err);
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const orders = await Order.find({ user: req.user })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("items.product", "name images");

    const total = await Order.countDocuments({ user: req.user });

    res.json({
      success: true,
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user,
    }).populate("items.product", "name images");

    if (!order) {
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, order });
  } catch (err) {
    next(err);
  }
};
