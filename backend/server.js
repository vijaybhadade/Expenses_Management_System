
const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const app = express();

const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const database = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const dashBordRoutes = require("./routes/dashBordRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const recurringTransactionRoutes = require("./routes/recurringTransactionRoutes");

const { errorHandle } = require("./middileware/errorHandler");
const {
  startRecurringScheduler,
} = require("./services/recurringTransactionScheduler");

const PORT = process.env.PORT || 5000;

// Global middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// API routes
app.use("/api", userRoutes);
app.use("/api", expenseRoutes);
app.use("/api", dashBordRoutes);
app.use("/api", budgetRoutes);
app.use("/api", incomeRoutes);
app.use("/api", transactionRoutes);

// Recurring transaction routes
app.use("/api/recurring-transactions", recurringTransactionRoutes);

// Error handling middleware (must be after routes)
app.use(errorHandle);

// Start server
const executeServer = async () => {
  try {
    await database();

    startRecurringScheduler();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Internal server error:", error);
    process.exit(1);
  }
};

executeServer();
