import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FileChartColumnIncreasing,
  Star,
  TrendingUp,
  ChevronDown,
  Wallet,
  Trash2,
  ReceiptText,
  IndianRupee,
} from "lucide-react";
import api from "../api/axiosIntance.js";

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

const CARD_STYLES = {
  blue: { iconBg: "bg-blue-50", iconText: "text-blue-600" },
  green: { iconBg: "bg-emerald-50", iconText: "text-emerald-600" },
  red: { iconBg: "bg-rose-50", iconText: "text-rose-600" },
  yellow: { iconBg: "bg-amber-50", iconText: "text-amber-600" },
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

// Keep date values in the user's local calendar rather than converting
// YYYY-MM-DD values through UTC.
const toLocalIsoDate = (date) => {
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().split("T")[0];
};

const parseLocalDate = (value) => {
  if (!value) return new Date(NaN);

  // A date-only value should be parsed as local time.
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  // MongoDB commonly returns an ISO timestamp.
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? parsed
    : new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
};

const toDateInputValue = (value) => {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "" : toLocalIsoDate(parsed);
};

const formatDisplayDate = (value) => {
  const date = parseLocalDate(value);
  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInitialFormState = () => ({
  amount: "",
  category: "",
  date: toLocalIsoDate(new Date()),
  description: "",
});

// Supports common response wrappers while keeping the component independent
// from whether the controller returns { expenses }, { data: { expenses } },
// { data: [...] }, or a direct array.
const extractExpenseList = (responseData) => {
  const candidates = [
    responseData,
    responseData?.expenses,
    responseData?.data,
    responseData?.data?.expenses,
    responseData?.items,
    responseData?.results,
  ];

  const list = candidates.find(Array.isArray);
  if (!list) {
    throw new Error(
      responseData?.message || "The expenses API returned an unexpected response."
    );
  }

  return list.map((item) => ({
    id: item._id || item.id,
    amount: Number(item.amount) || 0,
    category: item.category || "Uncategorized",
    rawDate: toDateInputValue(item.date || item.rawDate),
    formattedDate: formatDisplayDate(item.date || item.rawDate),
    description: item.description || "",
  }));
};

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState(getInitialFormState);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const loadExpenses = useCallback(async (signal) => {
    const response = await api.get("/expenses", {
      params: { page: 1, limit: 100 },
      signal,
    });

    if (response.data?.success === false) {
      throw new Error(response.data.message || "Failed to fetch expenses.");
    }

    return extractExpenseList(response.data);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isCurrent = true;

    const fetchExpenses = async () => {
      setIsLoading(true);
      setError("");

      try {
        const items = await loadExpenses(controller.signal);
        if (isCurrent) setExpenses(items);
      } catch (err) {
        if (!isCurrent || controller.signal.aborted) return;

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load expenses."
        );
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    fetchExpenses();

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [loadExpenses]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmitExpense = async (event) => {
    event.preventDefault();

    const numericAmount = Number(formData.amount);

    if (
      !formData.date ||
      !formData.category ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Enter a valid amount, category, and date.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setSuccessMessage("");

    try {
      await api.post("/expenses", {
        amount: numericAmount,
        category: formData.category,
        date: formData.date,
        description: formData.description.trim(),
      });

      setFormData(getInitialFormState());

      // Reload from MongoDB so the UI displays the saved server record.
      const updatedExpenses = await loadExpenses();
      setExpenses(updatedExpenses);
      setSuccessMessage("Expense added successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to save expense."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteExpense = async (id) => {
    const target = expenses.find((item) => item.id === id);
    if (!target) return;

    const label = `${target.category} (${formatCurrency(target.amount)})`;
    if (!window.confirm(`Delete ${label}?`)) return;

    setDeletingId(id);
    setError("");
    setSuccessMessage("");

    try {
      await api.delete(`/expenses/${id}`);
      setExpenses((previous) =>
        previous.filter((item) => item.id !== id)
      );
      setSuccessMessage("Expense deleted successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to delete expense."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancel = () => {
    setFormData(getInitialFormState());
    setError("");
    setSuccessMessage("");
  };

  const summaryCards = useMemo(() => {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);

    const now = new Date();
    const thisMonthTotal = expenses
      .filter((item) => {
        const date = parseLocalDate(item.rawDate);
        return (
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
        );
      })
      .reduce((sum, item) => sum + item.amount, 0);

    const largest = expenses.reduce(
      (max, item) => (item.amount > max ? item.amount : max),
      0
    );

    const categoryTotals = expenses.reduce((totals, item) => {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
      return totals;
    }, {});

    let topCategory = "None yet";
    let topCategoryShare = 0;

    if (total > 0) {
      const [highestCategory, highestValue] = Object.entries(
        categoryTotals
      ).sort((a, b) => b[1] - a[1])[0];

      topCategory = highestCategory;
      topCategoryShare = Math.round((highestValue / total) * 100);
    }

    return [
      {
        title: "Total Expenses",
        amount: formatCurrency(total),
        subtitle: `${expenses.length} ${
          expenses.length === 1 ? "transaction" : "transactions"
        }`,
        icon: Wallet,
        color: "red",
      },
      {
        title: "This Month",
        amount: formatCurrency(thisMonthTotal),
        subtitle: "Current calendar month",
        icon: TrendingUp,
        color: "blue",
      },
      {
        title: "Largest Expense",
        amount: formatCurrency(largest),
        subtitle: "Highest single spend",
        icon: Star,
        color: "yellow",
      },
      {
        title: "Top Category",
        amount: total > 0 ? `${topCategoryShare}%` : "0%",
        subtitle: topCategory,
        icon: FileChartColumnIncreasing,
        color: "green",
      },
    ];
  }, [expenses]);

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 text-slate-900 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Expenses
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track, categorize, and manage your daily spending.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-3.5 shadow-sm sm:self-auto">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
              VB
            </div>
            <span className="text-sm font-semibold text-slate-700">
              Vijay Bhadade
            </span>
            <ChevronDown size={16} className="text-slate-400" />
          </div>
        </header>

        {/* API feedback */}
        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {error}
          </div>
        )}
        {successMessage && (
          <div
            role="status"
            className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          >
            {successMessage}
          </div>
        )}

        {/* Summary cards */}
        <section
          aria-label="Expense Summary"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {summaryCards.map((item) => {
            const Icon = item.icon;
            const style = CARD_STYLES[item.color];

            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      {isLoading ? "..." : item.amount}
                    </p>
                  </div>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${style.iconBg} ${style.iconText}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 text-xs">
                  <span className="truncate font-medium text-slate-500">
                    {isLoading ? "Loading..." : item.subtitle}
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* History and form */}
        <main className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="flex min-w-0 flex-col rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Expense History
                </h2>
                <p className="text-xs text-slate-500">
                  Recent transactions logged in your account
                </p>
              </div>
              {!isLoading && expenses.length > 0 && (
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {expenses.length}{" "}
                  {expenses.length === 1 ? "Entry" : "Entries"}
                </span>
              )}
            </div>

            {isLoading ? (
              <div className="flex flex-1 items-center justify-center py-14 text-sm text-slate-500">
                Loading expenses...
              </div>
            ) : expenses.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <ReceiptText size={24} />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No expenses recorded
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Fill out the form to log your first expense and track your
                  spending breakdown.
                </p>
              </div>
            ) : (
              <div className="max-h-120 divide-y divide-slate-100 overflow-y-auto pr-1">
                {expenses.map((expense) => (
                  <div
                    key={expense.id}
                    className="group flex items-center justify-between gap-4 rounded-lg px-2 py-3.5 transition-colors hover:bg-slate-50/80"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                          {expense.category}
                        </span>
                        <span className="text-xs text-slate-400">
                          {expense.formattedDate}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm font-medium text-slate-800">
                        {expense.description || "No description provided"}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-sm font-bold text-slate-900">
                        {formatCurrency(expense.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteExpense(expense.id)}
                        disabled={deletingId === expense.id}
                        aria-label="Delete expense"
                        title="Delete expense"
                        className="rounded-md p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus:opacity-100 disabled:cursor-not-allowed disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        {deletingId === expense.id ? (
                          <span className="text-xs">...</span>
                        ) : (
                          <Trash2 size={16} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Add Expense Form */}
          <section className="lg:col-span-5">
            <form
              onSubmit={handleSubmitExpense}
              className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="mb-5">
                <h2 className="text-lg font-bold text-slate-900">
                  Add New Expense
                </h2>
                <p className="text-xs text-slate-500">
                  Fields marked with * are required
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="amount"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Amount <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <IndianRupee size={15} />
                    </div>
                    <input
                      type="number"
                      id="amount"
                      name="amount"
                      min="0.01"
                      step="any"
                      value={formData.amount}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      required
                      disabled={isSubmitting}
                      className="h-10 w-full rounded-lg border border-slate-300 pl-9 pr-3 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="category"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-60"
                  >
                    <option value="" disabled>
                      Select a category
                    </option>
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="date"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Description{" "}
                    <span className="font-normal text-slate-400">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="e.g., Lunch with team, Monthly electricity bill..."
                    rows={3}
                    disabled={isSubmitting}
                    className="w-full resize-none rounded-lg border border-slate-300 p-3 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isSubmitting}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Saving..." : "Save Expense"}
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Expenses;
