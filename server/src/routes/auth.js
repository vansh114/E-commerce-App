const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const authController = require("../controllers/authController");

router.post(
  "/register",
  [
    body("name", "Name must be at least 2 characters!").notEmpty().isString(),
    body("email", "Invalid email!").isEmail().normalizeEmail(),
    body("password", "Password must be at least 6 characters!").isLength({
      min: 6,
    }),
  ],
  authController.register
);

router.post(
  "/login",
  [
    body("email", "Enter a valid email").isEmail().normalizeEmail(),
    body("password", "Password is required").exists(),
  ],
  authController.login
);

module.exports = router;
