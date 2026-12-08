import { useState } from "react";
import { X, Wallet, TrendingUp } from "lucide-react";
import Switch from "react-switch";

const CATEGORIES = [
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

const SOURCES = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Scholarship",
  "Gift",
];

const FREQUENCIES = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
  { label: "Monthly", value: "monthly" },
  { label: "Yearly", value: "yearly" },
];

const addFrequencyToDate = (dateStr, frequency, isMonthEnd = false) => {
  if (!dateStr) return "";

  const [yearStr, monthStr, dayStr] = dateStr.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr) - 1;
  const day = Number(dayStr);

  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) {
    return "";
  }

  if (frequency === "daily") {
    return new Date(Date.UTC(year, month, day + 1)).toISOString().slice(0, 10);
  }

  if (frequency === "weekly") {
    return new Date(Date.UTC(year, month, day + 7)).toISOString().slice(0, 10);
  }

  if (frequency === "monthly") {
    const targetMonth = month + 1;
    const lastDay = new Date(Date.UTC(year, targetMonth + 1, 0)).getUTCDate();
    const targetDay = isMonthEnd ? lastDay : Math.min(day, lastDay);
    return new Date(Date.UTC(year, targetMonth, targetDay)).toISOString().slice(0, 10);
  }

  if (frequency === "yearly") {
    const targetYear = year + 1;
    const lastDay = new Date(Date.UTC(targetYear, month + 1, 0)).getUTCDate();
    const targetDay = Math.min(day, lastDay);
    return new Date(Date.UTC(targetYear, month, targetDay)).toISOString().slice(0, 10);
  }

  return "";
};

const RecurringForm = ({ isOpen = true, onClose, onSave }) => {
  const [entryType, setEntryType] = useState("expense");
  const [source, setSource] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [repeat, setRepeat] = useState("monthly");
  const [startDate, setStartDate] = useState("");
  const [nextDue, setNextDue] = useState("");
  const [endDate, setEndDate] = useState("");
  const [monthEnd, setMonthEnd] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const isIncome = entryType === "income";

  const clearError = () => {
    if (formError) setFormError("");
  };

  const handleTypeChange = (nextType) => {
    setEntryType(nextType);
    if (nextType === "income") {
      setCategory("");
    } else {
      setSource("");
    }
    setFormError("");
  };

  const handleFrequencyChange = (newFrequency) => {
    setRepeat(newFrequency);

    if (newFrequency !== "monthly") {
      setMonthEnd(false);
    }

    if (startDate) {
      setNextDue(
        addFrequencyToDate(
          startDate,
          newFrequency,
          newFrequency === "monthly" && monthEnd
        )
      );
    }

    clearError();
  };

  const handleStartDateChange = (newStartDate) => {
    setStartDate(newStartDate);

    if (newStartDate) {
      setNextDue(addFrequencyToDate(newStartDate, repeat, repeat === "monthly" && monthEnd));
    } else {
      setNextDue("");
    }

    if (endDate && newStartDate && endDate < newStartDate) {
      setEndDate("");
    }

    clearError();
  };

  const resetFields = () => {
    setEntryType("expense");
    setSource("");
    setCategory("");
    setAmount("");
    setRepeat("monthly");
    setStartDate("");
    setNextDue("");
    setEndDate("");
    setMonthEnd(false);
    setIsActive(true);
    setFormError("");
  };

  const handleCancel = () => {
    resetFields();
    if (onClose) onClose();
  };

  const validateForm = () => {
    const numericAmount = Number(amount);

    if (!amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      return "Amount must be greater than zero.";
    }

    if (isIncome && !source) {
      return "Please select an income source.";
    }

    if (!isIncome && !category) {
      return "Please select an expense category.";
    }

    if (!startDate) {
      return "Start Date is required.";
    }

    if (!nextDue) {
      return "Next Due Date is required.";
    }

    if (nextDue < startDate) {
      return "Next Due Date must not be before Start Date.";
    }

    if (endDate && endDate < startDate) {
      return "End Date must not be before Start Date.";
    }

    if (endDate && nextDue && endDate < nextDue) {
      return "End Date must not be before Next Due Date.";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const errorMessage = validateForm();
    if (errorMessage) {
      setFormError(errorMessage);
      return;
    }

    setFormError("");

    const payload = {
      type: entryType,
      ...(isIncome ? { source } : { category }),
      amount: Number(amount),
      frequency: repeat,
      startDate,
      nextDueDate: nextDue || startDate,
      endDate: endDate || null,
      isMonthEnd: repeat === "monthly" ? monthEnd : false,
      isActive,
    };

    try {
      setIsSubmitting(true);
      if (onSave) {
        await onSave(payload);
      }
      resetFields();
      if (onClose) onClose();
    } catch (err) {
      setFormError(err?.message || "Failed to save recurring entry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-label={isIncome ? "Add Recurring Income" : "Add Recurring Expense"}
      className={`fixed rounded-l-xl top-0 right-0 z-50 h-screen w-full max-w-md overflow-y-auto border-l bg-white shadow-2xl transition-colors ${
        isIncome ? "border-emerald-700" : "border-blue-700"
      }`}
    >
      <div
        className={`sticky top-0 z-10 flex items-center justify-between px-4 py-3.5 font-bold text-white transition-colors ${
          isIncome ? "bg-emerald-600" : "bg-blue-700"
        }`}
      >
        <span className="text-base">
          + {isIncome ? "Add Recurring Income" : "Add Recurring Expense"}
        </span>
        <button
          type="button"
          onClick={handleCancel}
          disabled={isSubmitting}
          aria-label="Close panel"
          className="cursor-pointer rounded-md p-1 transition hover:bg-black/15 disabled:opacity-50"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5 p-4">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleTypeChange("expense")}
            className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border font-semibold transition ${
              !isIncome
                ? "border-blue-600 bg-blue-50 text-blue-700 shadow-xs"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Wallet size={18} className={!isIncome ? "text-blue-600" : "text-slate-500"} />
            <span>Expense</span>
          </button>

          <button
            type="button"
            onClick={() => handleTypeChange("income")}
            className={`flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border font-semibold transition ${
              isIncome
                ? "border-emerald-600 bg-emerald-50 text-emerald-700 shadow-xs"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <TrendingUp
              size={18}
              className={isIncome ? "text-emerald-600" : "text-slate-500"}
            />
            <span>Income</span>
          </button>
        </div>

        {isIncome ? (
          <div className="flex flex-col gap-1">
            <label htmlFor="source" className="text-sm font-semibold text-slate-800">
              Source <span className="text-red-500">*</span>
            </label>
            <select
              id="source"
              value={source}
              onChange={(e) => {
                setSource(e.target.value);
                clearError();
              }}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:outline-none"
            >
              <option value="" disabled>
                Select Source
              </option>
              {SOURCES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <label htmlFor="category" className="text-sm font-semibold text-slate-800">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                clearError();
              }}
              className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
            >
              <option value="" disabled>
                Select Category
              </option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label htmlFor="amount" className="text-sm font-semibold text-slate-800">
            Amount <span className="text-red-500">*</span>
          </label>
          <div className="flex h-10 overflow-hidden rounded-lg border border-slate-300 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
            <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-600">
              ₹
            </span>
            <input
              type="number"
              id="amount"
              min="0.01"
              step="any"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                clearError();
              }}
              className="w-full px-3 text-sm text-slate-800 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-slate-800">
            Frequency <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-4 gap-2">
            {FREQUENCIES.map((freq) => {
              const active = repeat === freq.value;
              return (
                <button
                  key={freq.value}
                  type="button"
                  onClick={() => handleFrequencyChange(freq.value)}
                  className={`h-9 cursor-pointer rounded-lg border text-sm font-medium transition ${
                    active
                      ? isIncome
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {freq.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="startDate" className="text-sm font-semibold text-slate-800">
              Start Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => handleStartDateChange(e.target.value)}
              className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="nextDue" className="text-sm font-semibold text-slate-800">
              Next Due Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="nextDue"
              min={startDate || undefined}
              value={nextDue}
              onChange={(e) => {
                setNextDue(e.target.value);
                clearError();
              }}
              className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="endDate" className="text-sm font-semibold text-slate-800">
            End Date (Optional)
          </label>
          <input
            type="date"
            id="endDate"
            min={nextDue || startDate || undefined}
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              clearError();
            }}
            className="h-10 rounded-lg border border-slate-300 px-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {repeat === "monthly" && (
          <label className="flex cursor-pointer items-center gap-2.5 pt-0.5">
            <input
              type="checkbox"
              checked={monthEnd}
              onChange={(e) => {
                const checked = e.target.checked;
                setMonthEnd(checked);

                if (startDate) {
                  setNextDue(addFrequencyToDate(startDate, repeat, checked));
                }

                clearError();
              }}
              className="h-4 w-4 rounded border-slate-300 accent-blue-600"
            />
            <span className="text-sm font-medium text-slate-800">Mark as Month End</span>
          </label>
        )}

        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-semibold text-slate-800">Status</span>
          <div className="flex items-center gap-2.5">
            <Switch
              onChange={(val) => {
                setIsActive(val);
                clearError();
              }}
              checked={isActive}
              onColor="#16a34a"
              height={22}
              width={44}
              aria-label="Toggle active status"
            />
            <span className="text-sm font-medium text-slate-700">
              {isActive ? "Active" : "Paused"}
            </span>
          </div>
        </div>

        {formError && (
          <div
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
          >
            {formError}
          </div>
        )}

        <div className="mt-2 grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="h-10 cursor-pointer rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`h-10 cursor-pointer rounded-xl text-sm font-semibold text-white transition disabled:opacity-60 ${
              isIncome
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isSubmitting
              ? "Saving..."
              : isIncome
              ? "Save Recurring Income"
              : "Save Recurring Expense"}
          </button>
        </div>
      </form>
    </aside>
  );
};

export default RecurringForm;