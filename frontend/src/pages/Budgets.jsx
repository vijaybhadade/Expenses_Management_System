import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, Lightbulb, Logs } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LabelList,
  Tooltip,
  Legend,
  XAxis,
  YAxis,
} from "recharts";
import api from "../api/axiosIntance.js";
import budgetImg from "../assets/budget.png";
import totalBudgetImg from "../assets/wallet.png";
import totalSpentImg from "../assets/wallet (2).png";
import remainingImg from "../assets/accept.png";
import statusImg from "../assets/exclamation.png";
import addBudgetImg from "../assets/plus.png";

const BUDGET_CATEGORIES = [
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

const AVAILABLE_MONTHS = [
  "2026-09",
  "2026-10",
  "2026-11",
  "2026-12",
];

const MONTH_LABELS = {
  "2026-09": "September 2026",
  "2026-10": "October 2026",
  "2026-11": "November 2026",
  "2026-12": "December 2026",
};

const CARD_PALETTES = [
  {
    card: "border-emerald-200 bg-emerald-50",
    imageWrap: "bg-emerald-100",
    value: "text-slate-950",
  },
  {
    card: "border-blue-200 bg-blue-50",
    imageWrap: "bg-blue-100",
    value: "text-slate-950",
  },
  {
    card: "border-emerald-200 bg-emerald-50",
    imageWrap: "bg-emerald-100",
    value: "text-slate-950",
  },
  {
    card: "border-rose-200 bg-rose-50",
    imageWrap: "bg-rose-100",
    value: "text-emerald-700",
  },
];

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const getOverallStatus = (totalBudget, totalSpent) => {
  if (totalBudget <= 0) {
    return { label: "No Budget", className: "text-slate-700" };
  }
  if (totalSpent > totalBudget) {
    return { label: "Over Budget", className: "text-rose-700" };
  }
  const usageRatio = totalSpent / totalBudget;
  if (usageRatio >= 0.9) {
    return { label: "Near Limit", className: "text-amber-700" };
  }
  return { label: "On Track", className: "text-emerald-700" };
};

const getRemainingColorClass = (remaining, budget) => {
  if (remaining < 0) {
    return "text-rose-600 font-semibold";
  }
  if (budget > 0 && remaining <= budget * 0.1) {
    return "text-amber-600 font-semibold";
  }
  return "text-emerald-600 font-semibold";
};

const getCategoryStatus = (budget, spent) => {
  const percentage = budget > 0 ? (spent / budget) * 100 : 0;

  if (budget <= 0) {
    return {
      label: "No Budget",
      badgeClass: "bg-slate-200 text-slate-700",
    };
  }
  if (percentage > 100) {
    return {
      label: "Exceeded",
      badgeClass: "bg-red-200 text-red-700",
    };
  }
  if (percentage >= 90) {
    return {
      label: "Near Limit",
      badgeClass: "bg-yellow-200 text-yellow-800",
    };
  }
  return {
    label: "Within Budget",
    badgeClass: "bg-green-200 text-green-700",
  };
};

const fetchBudgetsByMonth = async (month, signal) => {
  const response = await api.get("/budget/compare", {
    params: { month },
    signal,
  });

  const data = response.data;
  if (data && data.success === false) {
    throw new Error(data.message || "Failed to fetch budgets.");
  }

  const comparisons = Array.isArray(data?.comparisons) ? data.comparisons : [];
  return comparisons.map((item) => ({
    category: item.category,
    Budget: Number(item.limit ?? 0),
    Spent: Number(item.spent ?? 0),
  }));
};

const upsertBudgetForMonth = async ({ month, category, budget }) => {
  const response = await api.post("/budget", {
    month,
    category,
    limit: budget,
  });

  const data = response.data;
  if (data && data.success === false) {
    throw new Error(data.message || "Failed to save budget.");
  }

  return data;
};

const Budgets = () => {
  const [selectedMonth, setSelectedMonth] = useState("2026-11");
  const [isMonthMenuOpen, setIsMonthMenuOpen] = useState(false);
  const monthMenuRef = useRef(null);

  const [category, setCategory] = useState("");
  const [budgetAmount, setBudgetAmount] = useState("");
  const [budgetData, setBudgetData] = useState([]);

  const [loadedMonth, setLoadedMonth] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const isLoading = loadedMonth !== selectedMonth;
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isMonthMenuOpen) return;

    const handleOutsideClick = (event) => {
      if (
        monthMenuRef.current &&
        !monthMenuRef.current.contains(event.target)
      ) {
        setIsMonthMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isMonthMenuOpen]);

  useEffect(() => {
    const controller = new AbortController();
    let isCurrent = true;

    const loadBudgets = async () => {
      try {
        setError("");
        const items = await fetchBudgetsByMonth(
          selectedMonth,
          controller.signal
        );

        if (!isCurrent) return;
        setBudgetData(items);
      } catch (err) {
        if (!isCurrent || controller.signal.aborted) return;

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to fetch budgets."
        );
        setBudgetData([]);
      } finally {
        if (isCurrent) {
          setLoadedMonth(selectedMonth);
        }
      }
    };

    loadBudgets();

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [selectedMonth, reloadKey]);

  const totalBudget = budgetData.reduce(
    (sum, item) => sum + Number(item.Budget || 0),
    0
  );

  const totalSpent = budgetData.reduce(
    (sum, item) => sum + Number(item.Spent || 0),
    0
  );

  const remaining = totalBudget - totalSpent;
  const overallStatus = getOverallStatus(totalBudget, totalSpent);

  const remainingCardClass =
    remaining < 0
      ? "text-rose-700"
      : totalBudget > 0 && remaining <= totalBudget * 0.1
        ? "text-amber-700"
        : "text-emerald-700";

  const cardSummary = [
    {
      id: 1,
      image: totalBudgetImg,
      title: "Total Budgets",
      value: formatCurrency(totalBudget),
      valueClass: CARD_PALETTES[0].value,
    },
    {
      id: 2,
      image: totalSpentImg,
      title: "Total Spent",
      value: formatCurrency(totalSpent),
      valueClass: CARD_PALETTES[1].value,
    },
    {
      id: 3,
      image: remainingImg,
      title: "Remaining",
      value: formatCurrency(remaining),
      valueClass: remainingCardClass,
    },
    {
      id: 4,
      image: statusImg,
      title: "Status",
      value: overallStatus.label,
      valueClass: overallStatus.className,
    },
  ];

  const handleBudgetSubmit = async (event) => {
    event.preventDefault();

    const numericAmount = Number(budgetAmount);
    if (!category || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      await upsertBudgetForMonth({
        month: selectedMonth,
        category,
        budget: numericAmount,
      });

      setCategory("");
      setBudgetAmount("");
      setLoadedMonth(null);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to save budget."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-full bg-slate-50/70 p-4 sm:p-6 xl:p-8">
      {/* Header & Month Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={budgetImg}
            alt="budget"
            className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
          />
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Budgets</h1>
            <p className="mt-1 text-sm text-slate-600 sm:text-base">
              Set spending limits and track your budget progress
            </p>
          </div>
        </div>

        <div ref={monthMenuRef} className="relative">
          <button
            type="button"
            aria-expanded={isMonthMenuOpen}
            onClick={() => setIsMonthMenuOpen((prev) => !prev)}
            className="flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-blue-300 hover:bg-blue-50/50"
          >
            <CalendarDays size={17} />
            <span>{MONTH_LABELS[selectedMonth] ?? selectedMonth}</span>
            <ChevronDown size={17} />
          </button>

          {isMonthMenuOpen && (
            <div className="absolute right-0 z-20 mt-1.5 w-44 rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
              {AVAILABLE_MONTHS.map((monthKey) => (
                <button
                  key={monthKey}
                  type="button"
                  onClick={() => {
                    if (monthKey !== selectedMonth) {
                      setError("");
                      setSelectedMonth(monthKey);
                    }
                    setIsMonthMenuOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-sm transition hover:bg-slate-50 ${
                    selectedMonth === monthKey
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "text-slate-700"
                  }`}
                >
                  <span>{MONTH_LABELS[monthKey] ?? monthKey}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => {
              setLoadedMonth(null);
              setReloadKey((key) => key + 1);
            }}
            className="cursor-pointer rounded-md bg-rose-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-rose-700"
          >
            Retry
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cardSummary.map((item, index) => {
          const palette = CARD_PALETTES[index % CARD_PALETTES.length];

          return (
            <div
              key={item.id}
              className={`flex min-h-28 w-full items-center gap-4 rounded-2xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${palette.card}`}
            >
              {item.image && (
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${palette.imageWrap}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-9 w-9 object-contain"
                  />
                </div>
              )}

              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-slate-700">
                  {item.title}
                </h2>
                <span
                  className={`mt-1 block text-2xl font-extrabold tracking-tight sm:text-3xl ${item.valueClass}`}
                >
                  {isLoading ? "..." : item.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart and Form */}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:col-span-8">
          <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Budget Overview</h3>
          <div className="h-85 w-full sm:h-95">
            {isLoading ? (
              <div className="flex h-full items-center justify-center text-sm font-medium text-slate-500">
                Loading budget chart...
              </div>
            ) : budgetData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-500">
                No budget data available for{" "}
                {MONTH_LABELS[selectedMonth] ?? selectedMonth}.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={budgetData}
                  barGap={7}
                  margin={{ top: 25, right: 15, left: 10, bottom: 36 }}
                >
                  <Tooltip formatter={formatCurrency} />
                  <Legend iconType="circle" verticalAlign="top" />
                  <XAxis
                    dataKey="category"
                    interval={0}
                    angle={-18}
                    textAnchor="end"
                    height={52}
                    tick={{ fontSize: 11, fontWeight: 600 }}
                  />
                  <YAxis
                    domain={[0, "auto"]}
                    tickCount={4}
                    tickFormatter={formatCurrency}
                  />
                  <Bar dataKey="Spent" name="Spent" fill="#1677F2" radius={[6, 6, 0, 0]}>
                    <LabelList position="top" formatter={formatCurrency} />
                  </Bar>
                  <Bar dataKey="Budget" name="Budget" fill="#DCE4F0" radius={[6, 6, 0, 0]}>
                    <LabelList position="top" formatter={formatCurrency} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <form
          onSubmit={handleBudgetSubmit}
          className="flex w-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-4"
        >
          <div className="flex items-center gap-3">
            <img
              src={addBudgetImg}
              alt="Add budget"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Set Monthly Budget
            </h2>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="category"
              className="text-sm font-medium text-slate-700"
            >
              Category <span className="text-rose-500">*</span>
            </label>
            <select
              id="category"
              name="category"
              required
              disabled={isSubmitting}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-60"
            >
              <option value="" disabled>
                Select a category
              </option>
              {BUDGET_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="amount"
              className="text-sm font-medium text-slate-700"
            >
              Budget Amount <span className="text-rose-500">*</span>
            </label>
            <input
              id="amount"
              name="amount"
              type="number"
              min="1"
              step="any"
              required
              disabled={isSubmitting}
              placeholder="Enter amount"
              value={budgetAmount}
              onChange={(e) => setBudgetAmount(e.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 px-3 text-sm font-medium text-slate-900 transition placeholder:font-normal placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : "+ Set Budget"}
          </button>
        </form>
      </div>

      {/* Category Status and Tip */}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        <div className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:col-span-9">
          <div className="mb-4 flex items-center gap-2.5">
            <Logs size={19} strokeWidth={2.5} />
            <h3 className="text-xl font-bold tracking-tight text-slate-900">
              Category-wise Budget Status
            </h3>
          </div>

          <div className="grid grid-cols-5 gap-2 rounded-lg bg-slate-100 p-3 text-center text-xs font-bold text-slate-600 sm:text-sm">
            <span>Category</span>
            <span>Budget</span>
            <span>Spent</span>
            <span>Remaining</span>
            <span>Status</span>
          </div>

          {isLoading ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Loading categories...
            </p>
          ) : budgetData.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              No budgets set for {MONTH_LABELS[selectedMonth] ?? selectedMonth}.
            </p>
          ) : (
            <ul className="mt-2 divide-y divide-slate-100">
              {budgetData.map((item, index) => {
                const itemRemaining =
                  Number(item.Budget || 0) - Number(item.Spent || 0);
                const status = getCategoryStatus(item.Budget, item.Spent);

                return (
                  <li
                    key={item.category ?? index}
                    className="grid grid-cols-5 items-center gap-2 py-3 text-center text-xs text-slate-700 sm:text-sm"
                  >
                    <span className="truncate px-1 font-medium text-slate-900">
                      {item.category}
                    </span>
                    <span>{formatCurrency(item.Budget)}</span>
                    <span>{formatCurrency(item.Spent)}</span>
                    <span
                      className={getRemainingColorClass(
                        itemRemaining,
                        item.Budget
                      )}
                    >
                      {formatCurrency(itemRemaining)}
                    </span>
                    <span className="flex justify-center px-1">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.badgeClass}`}
                      >
                        {status.label}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <aside className="relative flex min-h-64 w-full flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-linear-to-br from-emerald-50 to-teal-100 p-5 shadow-sm lg:col-span-3">
          <div className="flex items-center gap-2">
            <Lightbulb size={19} className="text-amber-500" />
            <h2 className="text-base font-bold text-slate-900">Budget Tip</h2>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
            Try to keep your spending within 80-90% of your budget to stay on
            track.
          </p>
          <div className="mt-auto flex items-end justify-end gap-2 pt-4" aria-hidden="true">
            <span className="text-6xl drop-shadow-sm">🐷</span>
            <span className="pb-1 text-3xl">🌱</span>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Budgets;