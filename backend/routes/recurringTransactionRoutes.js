
const express = require("express");
const routes = express.Router();

const { authenticateUser } = require("../middileware/authMeddileware");

const {
  createRecurringTransaction,
  getRecurringTransaction,
  getRecurringTransactionById,
  updateRecurringTransaction,
  deleteRecurringTransaction,
} = require("../controllers/recurringTransaction");

routes.use(authenticateUser);

// Create recurring transaction
routes.post("/", createRecurringTransaction);

// Get all recurring transactions
routes.get("/", getRecurringTransaction);

// Get recurring transaction by ID
routes.get("/:id", getRecurringTransactionById);

// Update recurring transaction
routes.put("/:id", updateRecurringTransaction);

// Delete recurring transaction
routes.delete("/:id", deleteRecurringTransaction);

module.exports = routes;
