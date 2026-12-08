
const {
  createRecurringTransactionService,
  getRecurringTransactionService,
  getRecurringTransactionByIdService,
  updateRecurringTransactionService,
  deleteRecurringTransactionService,
} = require("../services/recurringTransactionService");

// 1. Create recurring transaction
const createRecurringTransaction = async (req, res, next) => {
  try {
    const { userId } = req.user;

    const {
      amount,
      type,
      category,
      source,
      description,
      frequency,
      startDate,
      endDate,
      nextDueDate,
      isMonthEnd,
      isActive,
    } = req.body;

    const Recurring = await createRecurringTransactionService({
      userId,
      amount,
      type,
      category,
      source,
      description,
      frequency,
      startDate,
      endDate,
      nextDueDate,
      isMonthEnd,
      isActive,
    });

    res.status(201).json({
      success: true,
      message: "Create recurring transaction successfully.",
      Recurring,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get all recurring transactions
const getRecurringTransaction = async (req, res, next) => {
  try {
    const { userId } = req.user;

    const result = await getRecurringTransactionService({ userId });

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get recurring transaction by ID
const getRecurringTransactionById = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    const result = await getRecurringTransactionByIdService({
      userId,
      id,
    });

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update recurring transaction by ID
const updateRecurringTransaction = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    const {
      amount,
      type,
      category,
      source,
      description,
      frequency,
      startDate,
      nextDueDate,
      endDate,
      isActive,
      isMonthEnd,
    } = req.body;

    const updates = await updateRecurringTransactionService({
      amount,
      type,
      category,
      source,
      description,
      frequency,
      startDate,
      nextDueDate,
      endDate,
      isActive,
      isMonthEnd,
      userId,
      id,
    });

    res.status(200).json({
      success: true,
      updates,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete recurring transaction by ID
const deleteRecurringTransaction = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    const result = await deleteRecurringTransactionService({
      userId,
      id,
    });

    res.status(200).json({
      success: true,
      message: "Recurring transaction deleted successfully.",
      result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecurringTransaction,
  getRecurringTransaction,
  getRecurringTransactionById,
  updateRecurringTransaction,
  deleteRecurringTransaction,
};
