import { useState, useMemo } from "react";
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
  }).format(value);

// Format local calendar Date as YYYY-MM-DD without UTC shift
const toLocalIsoDate = (date) => {
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().split("T")[0];
};

// Parse YYYY-MM-DD safely into a local Date instance
const parseLocalDate = (isoDateStr) => {
  const [year, month, day] = isoDateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const formatDisplayDate = (isoDateStr) =>
  parseLocalDate(isoDateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const getInitialFormState = () => ({
  amount: "",
  category: "",
  date: toLocalIsoDate(new Date()),
  description: "",
});

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState(getInitialFormState);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitExpense = (e) => {
    e.preventDefault();

    const numericAmount = Number(formData.amount);
    if (
      !formData.date ||
      !formData.category ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      return;
    }

    const newExpense = {
      id: crypto.randomUUID(),
      rawDate: formData.date,
      formattedDate: formatDisplayDate(formData.date),
      category: formData.category,
      description: formData.description.trim(),
      amount: numericAmount,
    };

    setExpenses((prev) => [newExpense, ...prev]);
    setFormData(getInitialFormState());
  };

  const handleDeleteExpense = (id) => {
    const target = expenses.find((item) => item.id === id);
    const label = target ? `${target.category} (${formatCurrency(target.amount)})` : "this expense";
    if (!window.confirm(`Delete ${label}?`)) {
      return;
    }
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCancel = () => {
    setFormData(getInitialFormState());
  };

  const summaryCards = useMemo(() => {
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);

    const now = new Date();
    const thisMonthTotal = expenses
      .filter((item) => {
        const d = parseLocalDate(item.rawDate);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      })
      .reduce((sum, item) => sum + item.amount, 0);

    const largest = expenses.reduce(
      (max, item) => (item.amount > max ? item.amount : max),
      0
    );

    const categoryTotals = expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

    let topCategory = "None yet";
    let topCategoryShare = 0;

    if (total > 0) {
      const [highestCat, highestVal] = Object.entries(categoryTotals).sort(
        (a, b) => b[1] - a[1]
      )[0];
      topCategory = highestCat;
      topCategoryShare = Math.round((highestVal / total) * 100);
    }

    return [
      {
        title: "Total Expenses",
        amount: formatCurrency(total),
        subtitle: `${expenses.length} ${expenses.length === 1 ? "transaction" : "transactions"}`,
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
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6 lg:p-8 text-slate-900">
      <div className="mx-auto max-w-7xl">
        {/* Header / Top Navigation */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Expenses
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track, categorize, and manage your daily spending.
            </p>
          </div>

          <button
            type="button"
            className="flex items-center gap-3 self-start sm:self-auto rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-3.5 shadow-sm transition hover:bg-slate-50"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">
              VB
            </div>
            <span className="text-sm font-semibold text-slate-700">Vijay Bhadade</span>
            <ChevronDown size={16} className="text-slate-400" />
          </button>
        </header>

        {/* Summary Metric Cards */}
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
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{item.title}</p>
                    <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                      {item.amount}
                    </p>
                  </div>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${style.iconBg} ${style.iconText}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 text-xs">
                  <span className="truncate font-medium text-slate-500">{item.subtitle}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Main Content Grid: History & Add Form */}
        <main className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Expense History */}
          <section className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-7">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Expense History</h2>
                <p className="text-xs text-slate-500">Recent transactions logged in your account</p>
              </div>
              {expenses.length > 0 && (
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                  {expenses.length} {expenses.length === 1 ? "Entry" : "Entries"}
                </span>
              )}
            </div>

            {expenses.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <ReceiptText size={24} />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-700">No expenses recorded</p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Fill out the form to log your first expense and track your spending breakdown.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 overflow-y-auto max-h-120 pr-1">
                {expenses.map((expense) => (
                  <div
                    key={expense.id}
                    className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-slate-50/80 rounded-lg px-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                          {expense.category}
                        </span>
                        <span className="text-xs text-slate-400">{expense.formattedDate}</span>
                      </div>
                      <p className="mt-1 truncate text-sm font-medium text-slate-800">
                        {expense.description || "No description provided"}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-900">
                        {formatCurrency(expense.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteExpense(expense.id)}
                        aria-label="Delete expense"
                        className="rounded-md p-1.5 text-slate-400 opacity-0 transition hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100 focus:opacity-100"
                      >
                        <Trash2 size={16} />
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
              className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div className="mb-5">
                <h2 className="text-lg font-bold text-slate-900">Add New Expense</h2>
                <p className="text-xs text-slate-500">Fields marked with * are required</p>
              </div>

              <div className="space-y-4">
                {/* Amount */}
                <div>
                  <label htmlFor="amount" className="mb-1.5 block text-sm font-medium text-slate-700">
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
                      min="1"
                      step="any"
                      value={formData.amount}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      required
                      className="h-10 w-full rounded-lg border border-slate-300 pl-9 pr-3 text-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                {/* Category */}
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
                    className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="" disabled>
                      Select a category
                    </option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="description"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Description <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="e.g., Lunch with team, Monthly electricity bill..."
                    rows={3}
                    className="w-full resize-none rounded-lg border border-slate-300 p-3 text-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Save Expense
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