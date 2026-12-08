
const { RecurringModel } = require("../models/RecurringTransaction");
const mongoose = require("mongoose");

const ALLOWED_TYPES = ["income", "expense"];

const ALLOWED_INCOME_SOURCES = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Scholarship",
  "Gift",
];

const ALLOWED_EXPENSE_CATEGORIES = [
  "Food & Dining",
  "Groceries",
  "Transportation",
  "Housing & Rent",
  "Utilities",
  "Healthcare",
  "Shopping",
  "Entertainment",
  "Education",
  "Personal Care",
  "Travel",
  "EMI & Loans",
  "Insurance",
  "Family & Gifts",
];

const ALLOWED_FREQUENCIES = [
  "daily",
  "weekly",
  "monthly",
  "yearly",
];

const throwError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  throw error;
};

const validateType = (type) => {
  if (!ALLOWED_TYPES.includes(type)) {
    throwError("Please enter a valid transaction type!");
  }
};

const validateFrequency = (frequency) => {
  if (!ALLOWED_FREQUENCIES.includes(frequency)) {
    throwError("Please enter a valid frequency!");
  }
};

const validateAmount = (amount) => {
  const num = Number(amount);

  if (!Number.isFinite(num) || num <= 0) {
    throwError("Amount must be greater than zero!");
  }

  return num;
};

const validateSourceOrCategory = ({ type, source, category }) => {
  if (type === "income") {
    if (!source || !ALLOWED_INCOME_SOURCES.includes(source)) {
      throwError("Please enter a valid income source!");
    }
  }

  if (type === "expense") {
    if (!category || !ALLOWED_EXPENSE_CATEGORIES.includes(category)) {
      throwError("Please enter a valid expense category!");
    }
  }
};

const parseDate = (value, fieldName) => {
  const parsedDate = new Date(value);

  if (!value || Number.isNaN(parsedDate.getTime())) {
    throwError(`Please enter a valid ${fieldName}!`);
  }

  return parsedDate;
};

const validateDateRelationship = ({
  startDate,
  nextDueDate,
  endDate,
}) => {
  if (nextDueDate < startDate) {
    throwError("Next due date must not be earlier than start date!");
  }

  if (endDate) {
    if (endDate < startDate) {
      throwError("End date must not be earlier than start date!");
    }

    if (nextDueDate > endDate) {
      throwError("Next due date must not be later than end date!");
    }
  }
};

// 1. Create recurring transaction
const createRecurringTransactionService = async ({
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
}) => {
  const num = validateAmount(amount);

  validateType(type);
  validateFrequency(frequency);

  validateSourceOrCategory({
    type,
    source,
    category,
  });

  const startDateParse = parseDate(startDate, "start date");
  const nextDueDateParse = parseDate(nextDueDate, "next due date");

  const endDateParse = endDate
    ? parseDate(endDate, "end date")
    : null;

  validateDateRelationship({
    startDate: startDateParse,
    nextDueDate: nextDueDateParse,
    endDate: endDateParse,
  });

  if (
    isMonthEnd !== undefined &&
    typeof isMonthEnd !== "boolean"
  ) {
    throwError("isMonthEnd must be a boolean value!");
  }

  if (
    isActive !== undefined &&
    typeof isActive !== "boolean"
  ) {
    throwError("isActive must be a boolean value!");
  }

  if (
    description !== undefined &&
    typeof description !== "string"
  ) {
    throwError("Description must be a string!");
  }

  const createRecurring = await RecurringModel.create({
    userId,
    amount: num,
    type,
    ...(type === "income" ? { source } : { category }),
    description,
    frequency,
    startDate: startDateParse,
    nextDueDate: nextDueDateParse,
    endDate: endDateParse,
    isMonthEnd: type === "expense" && frequency === "monthly"
      ? (isMonthEnd ?? false)
      : false,
    isActive: isActive ?? true,
  });

  return createRecurring;
};

// 2. Get all recurring transactions
const getRecurringTransactionService = async ({ userId }) => {
  return await RecurringModel.find({ userId }).sort({
    nextDueDate: 1,
  });
};

// 3. Get recurring transaction by ID
const getRecurringTransactionByIdService = async ({ userId, id }) => {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throwError("Invalid recurring transaction ID!");
  }

  const result = await RecurringModel.findOne({
    _id: id,
    userId,
  });

  if (!result) {
    throwError("Recurring transaction not found!", 404);
  }

  return result;
};

// 4. Update recurring transaction by ID
const updateRecurringTransactionService = async ({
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
}) => {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throwError("Invalid recurring transaction ID!");
  }

  const existingRecord = await RecurringModel.findOne({
    _id: id,
    userId,
  });

  if (!existingRecord) {
    throwError("Recurring transaction not found!", 404);
  }

  const updatedFields = {};
  const unsetFields = {};

  if (amount !== undefined) {
    updatedFields.amount = validateAmount(amount);
  }

  if (type !== undefined) {
    validateType(type);
    updatedFields.type = type;
  }

  if (frequency !== undefined) {
    validateFrequency(frequency);
    updatedFields.frequency = frequency;
  }

  if (startDate !== undefined) {
    updatedFields.startDate = parseDate(startDate, "start date");
  }

  if (nextDueDate !== undefined) {
    updatedFields.nextDueDate = parseDate(
      nextDueDate,
      "next due date",
    );
  }

  if (endDate !== undefined) {
    updatedFields.endDate = endDate === null
      ? null
      : parseDate(endDate, "end date");
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      throwError("Description must be a string!");
    }

    updatedFields.description = description;
  }

  if (isActive !== undefined) {
    if (typeof isActive !== "boolean") {
      throwError("isActive must be a boolean value!");
    }

    updatedFields.isActive = isActive;
  }

  if (isMonthEnd !== undefined) {
    if (typeof isMonthEnd !== "boolean") {
      throwError("isMonthEnd must be a boolean value!");
    }

    updatedFields.isMonthEnd = isMonthEnd;
  }

  const effectiveType =
    updatedFields.type ?? existingRecord.type;

  const effectiveSource =
    source !== undefined ? source : existingRecord.source;

  const effectiveCategory =
    category !== undefined ? category : existingRecord.category;

  // Validate the final type and its corresponding source/category.
  validateSourceOrCategory({
    type: effectiveType,
    source: effectiveSource,
    category: effectiveCategory,
  });

  if (effectiveType === "income") {
    if (source !== undefined) {
      updatedFields.source = source;
    }

    // Remove the old expense category when changing to income.
    unsetFields.category = 1;
  } else {
    if (category !== undefined) {
      updatedFields.category = category;
    }

    // Remove the old income source when changing to expense.
    unsetFields.source = 1;
  }

  const effectiveFrequency =
    updatedFields.frequency ?? existingRecord.frequency;

  if (effectiveType !== "expense" || effectiveFrequency !== "monthly") {
    updatedFields.isMonthEnd = false;
  }

  const effectiveStartDate =
    updatedFields.startDate ?? existingRecord.startDate;

  const effectiveNextDueDate =
    updatedFields.nextDueDate ?? existingRecord.nextDueDate;

  const effectiveEndDate =
    updatedFields.endDate !== undefined
      ? updatedFields.endDate
      : existingRecord.endDate;

  validateDateRelationship({
    startDate: effectiveStartDate,
    nextDueDate: effectiveNextDueDate,
    endDate: effectiveEndDate,
  });

  if (
    Object.keys(updatedFields).length === 0 &&
    Object.keys(unsetFields).length === 0
  ) {
    throwError("Please provide at least one field to update!");
  }

  const updateQuery = {};

  if (Object.keys(updatedFields).length > 0) {
    updateQuery.$set = updatedFields;
  }

  if (Object.keys(unsetFields).length > 0) {
    updateQuery.$unset = unsetFields;
  }

  const updatedRecord = await RecurringModel.findOneAndUpdate(
    { _id: id, userId },
    updateQuery,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!updatedRecord) {
    throwError("Recurring transaction not found!", 404);
  }

  return updatedRecord;
};

// 5. Delete recurring transaction
const deleteRecurringTransactionService = async ({ userId, id }) => {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throwError("Invalid recurring transaction ID!");
  }

  const deletedRecord = await RecurringModel.findOneAndDelete({
    _id: id,
    userId,
  });

  if (!deletedRecord) {
    throwError("Recurring transaction not found!", 404);
  }

  return deletedRecord;
};

module.exports = {
  createRecurringTransactionService,
  getRecurringTransactionService,
  getRecurringTransactionByIdService,
  updateRecurringTransactionService,
  deleteRecurringTransactionService,
};
