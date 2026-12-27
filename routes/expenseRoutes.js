
const express = require("express");
const router = express.Router();

const isLoggedIn = require("../middleware/auth");

router.use(isLoggedIn);

// Controller import
const expenseController = require("../controllers/expenseControllers");

// Dashboard
router.get("/", expenseController.dashboard);

// New expense form
router.get("/new", expenseController.renderNewForm);

// Create expense
router.post("/add", expenseController.createExpense);

// Show expense
router.get("/:id", expenseController.showExpense);

// Edit expense form
router.get("/:id/edit", expenseController.renderEditForm);

// Update expense
router.put("/:id", expenseController.updateExpense);

// Delete expense
router.delete("/:id", expenseController.deleteExpense);

module.exports = router;
