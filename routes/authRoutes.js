
const express = require("express");
const router = express.Router();


const authController = require("../controllers/authControllers");

// Register Routes
router.get("/register", authController.renderRegisterForm);
router.post("/register", authController.registerUser);

// Login Routes
router.get("/login", authController.renderLoginForm);
router.post("/login", authController.loginUser);

// Logout Route
router.get("/logout", authController.logoutUser);

module.exports = router;
