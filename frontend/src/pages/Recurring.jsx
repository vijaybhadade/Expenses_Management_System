import { RefreshCw, Search, ChevronDown, Pause, Play, Trash2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import schedule from "../assets/schedule.png";
import wallet from "../assets/wallet (2).png";
import repeat from "../assets/repeat.png";
import done from "../assets/accept.png";
import RecurringForm from "../components/RecurringForm";

const API_BASE = "/api/recurring-transactions";

const EXPENSE_CATEGORIES = [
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

const toMonthlyAmount = (amount, frequency) => {
  const num = Number(amount || 0);
  if (frequency === "daily") return num * 30;
  if (frequency === "weekly") return num * 4;
  if (frequency === "yearly") return num / 12;
  return num; // monthly
};

const formatCurrency = (val) =>
  `₹${Number(val ?? 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getDateKey = (date) => {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getItemTitle = (item) =>
  item?.type === "income"
    ? item?.source || item?.category || "Income"
    : item?.category || item?.source || "Expense";

const Recurring = ({ onFilterChange }) => {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [period, setPeriod] = useState("this-month");

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchRecurringTransactions = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const res = await fetch(API_BASE, {
        headers: getAuthHeaders(),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch recurring transactions.");
      }

      setRecords(Array.isArray(data.result) ? data.result : []);
    } catch (err) {
      setError(err.message || "Something went wrong while loading recurring rules.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(fetchRecurringTransactions);
  }, [fetchRecurringTransactions]);

  const updateFilters = (next) => {
    const updated = { search, category, status, period, ...next };
    setSearch(updated.search);
    setCategory(updated.category);
    setStatus(updated.status);
    setPeriod(updated.period);
    onFilterChange?.(updated);
  };

  // POST /api/recurring-transactions
  // POST /api/recurring-transactions
  const handleSaveRecurring = async (formPayload) => {
    setActionError("");

    const isIncome = formPayload.type === "income";
    const backendPayload = {
      type: formPayload.type,
      ...(isIncome
        ? { source: formPayload.source }
        : { category: formPayload.category }),
      amount: formPayload.amount,
      frequency: formPayload.frequency,
      startDate: formPayload.startDate,
      nextDueDate: formPayload.nextDueDate,
      endDate: formPayload.endDate,
      isMonthEnd: formPayload.isMonthEnd,
      isActive: formPayload.isActive,
    };

    const res = await fetch(API_BASE, {
      method: "POST",
      headers: getAuthHeaders(),
      credentials: "include",
      body: JSON.stringify(backendPayload),
    });

    const responseText = await res.text();
    console.log("Status:", res.status);
    console.log("Response:", responseText);

    let data = {};
    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      throw new Error("Backend returned an invalid JSON response.");
    }

    if (!res.ok) {
      console.log("Backend status:", res.status);
      console.log("Backend response:", data);

      throw new Error(
        data.message ||
        data.error ||
        `Request failed with status ${res.status}`
      );
    }

    await fetchRecurringTransactions();
  };

  // Pause / Resume via PUT /api/recurring-transactions/:id
  const handleToggleActive = async (item) => {
    const id = item._id || item.id;
    try {
      setBusyId(id);
      setActionError("");

      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        credentials: "include",
        body: JSON.stringify({ isActive: !item.isActive }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to update status.");
      }

      const updatedDoc = data.updates;
      setRecords((prev) =>
        prev.map((rec) =>
          (rec._id || rec.id) === id
            ? updatedDoc || { ...rec, isActive: !rec.isActive }
            : rec
        )
      );
    } catch (err) {
      setActionError(err.message || "Could not update recurring status.");
    } finally {
      setBusyId(null);
    }
  };

  // Delete via DELETE /api/recurring-transactions/:id
  const handleDelete = async (item) => {
    const label = getItemTitle(item);
    const confirmed = window.confirm(
      `Are you sure you want to delete "${label}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    const id = item._id || item.id;
    try {
      setBusyId(id);
      setActionError("");

      const res = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
        credentials: "include",
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete recurring transaction.");
      }

      setRecords((prev) => prev.filter((rec) => (rec._id || rec.id) !== id));
    } catch (err) {
      setActionError(err.message || "Could not delete recurring transaction.");
    } finally {
      setBusyId(null);
    }
  };

  // Summary metrics calculated from real records
  const summaryCards = useMemo(() => {
    const activeRecords = records.filter((r) => r.isActive !== false);

    const monthlyExpenseTotal = activeRecords
      .filter((r) => r.type === "expense")
      .reduce((sum, r) => sum + toMonthlyAmount(r.amount, r.frequency), 0);

    const sortedByDue = [...activeRecords]
      .filter((r) => r.nextDueDate)
      .sort((a, b) => new Date(a.nextDueDate) - new Date(b.nextDueDate));

    const earliestDue = sortedByDue[0]?.nextDueDate
      ? formatDate(sortedByDue[0].nextDueDate)
      : "-";

    return [
      {
        imageSrc: schedule,
        alt: "Recurring icon",
        name: "Total Recurring",
        value: records.length,
      },
      {
        imageSrc: wallet,
        alt: "Monthly total icon",
        name: "Monthly Total",
        value: formatCurrency(monthlyExpenseTotal),
      },
      {
        imageSrc: repeat,
        alt: "Next due icon",
        name: "Next Due",
        value: earliestDue,
      },
      {
        imageSrc: done,
        alt: "Active rules icon",
        name: "Active Rules",
        value: activeRecords.length,
      },
    ];
  }, [records]);

  // Upcoming transactions sorted by nearest nextDueDate
  const upcomingTransactions = useMemo(() => {
    return [...records]
      .filter((r) => r.isActive !== false && r.nextDueDate)
      .sort((a, b) => new Date(a.nextDueDate) - new Date(b.nextDueDate))
      .slice(0, 4);
  }, [records]);

  // Filtering by search, category, isActive status, and nextDueDate period
  const filteredRecords = useMemo(() => {
    const now = new Date();
    const todayKey = getDateKey(now);

    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const endOfMonthKey = getDateKey(endOfMonth);

    const next30Days = new Date(now);
    next30Days.setDate(now.getDate() + 30);
    const next30DaysKey = getDateKey(next30Days);

    return records.filter((item) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        String(item.category || "").toLowerCase().includes(q) ||
        String(item.source || "").toLowerCase().includes(q) ||
        String(item.frequency || "").toLowerCase().includes(q) ||
        String(item.description || "").toLowerCase().includes(q);

      const matchesCategory =
        category === "all" || item.category === category;

      const isItemActive = item.isActive !== false;
      const matchesStatus =
        status === "all" ||
        (status === "active" && isItemActive) ||
        (status === "paused" && !isItemActive);

      let matchesPeriod = true;
      if (period !== "all-time") {
        const dueDateKey = getDateKey(item.nextDueDate);

        if (!dueDateKey) {
          matchesPeriod = false;
        } else if (period === "this-month") {
          matchesPeriod = dueDateKey >= todayKey && dueDateKey <= endOfMonthKey;
        } else if (period === "next-30-days") {
          matchesPeriod = dueDateKey >= todayKey && dueDateKey <= next30DaysKey;
        }
      }

      return matchesSearch && matchesCategory && matchesStatus && matchesPeriod;
    });
  }, [records, search, category, status, period]);

  return (
    <div className="min-h-screen w-full bg-white border border-slate-300 shadow-sm rounded-xl p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-blue-100 p-3 flex items-center justify-center">
            <RefreshCw className="w-7 h-7 text-blue-600" />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Recurring Transactions
            </h1>
            <p className="text-sm text-slate-500">
              Manage your recurring income, bills, and subscriptions
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg px-4 py-2.5 flex items-center gap-1 whitespace-nowrap cursor-pointer transition active:scale-95"
        >
          <span>+</span>
          <span>Add Recurring</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((item) => (
          <div
            key={item.name}
            className="min-h-28 w-full flex flex-row items-center gap-3.5 bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm p-4 rounded-2xl transition"
          >
            <span className="bg-blue-100 rounded-full flex items-center justify-center shrink-0 h-14 w-14">
              <img
                src={item.imageSrc}
                alt={item.alt || item.name}
                className="w-8 h-8 object-contain"
              />
            </span>
            <div className="flex flex-1 flex-col gap-1 min-w-0">
              <span className="text-sm text-slate-500 truncate">{item.name}</span>
              <span className="font-bold text-2xl text-slate-900 truncate">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="w-full border border-slate-300 shadow-sm rounded-xl px-3 py-2 flex items-center gap-2 bg-white focus-within:border-blue-500">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            placeholder="Search recurring rules..."
            aria-label="Search recurring transactions"
            className="w-full min-w-0 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
        </div>

        <div className="relative w-full">
          <select
            value={category}
            onChange={(e) => updateFilters({ category: e.target.value })}
            aria-label="Filter by expense category"
            className="w-full appearance-none border border-slate-300 shadow-sm rounded-xl pl-3.5 pr-9 py-2 text-sm text-slate-700 bg-white cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Expense Categories</option>
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="relative w-full">
          <select
            value={status}
            onChange={(e) => updateFilters({ status: e.target.value })}
            aria-label="Filter by status"
            className="w-full appearance-none border border-slate-300 shadow-sm rounded-xl pl-3.5 pr-9 py-2 text-sm text-slate-700 bg-white cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="relative w-full">
          <select
            value={period}
            onChange={(e) => updateFilters({ period: e.target.value })}
            aria-label="Filter by due date period"
            className="w-full appearance-none border border-slate-300 shadow-sm rounded-xl pl-3.5 pr-9 py-2 text-sm text-slate-700 bg-white cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="this-month">This Month</option>
            <option value="next-30-days">Next 30 Days</option>
            <option value="all-time">All Time</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {actionError && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700"
        >
          {actionError}
        </div>
      )}

      {/* Main Content + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 items-start">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-900 mb-3">
            Recurring Rules ({filteredRecords.length})
          </h2>
          <div className="w-full border border-slate-300 shadow-sm rounded-xl px-4 py-2 flex flex-col items-stretch bg-white divide-y divide-slate-200 overflow-x-auto">
            {isLoading ? (
              <div className="py-8 text-center text-sm text-slate-500">
                Loading recurring transactions...
              </div>
            ) : error ? (
              <div className="py-8 text-center text-sm text-rose-600 flex flex-col items-center gap-2">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={fetchRecurringTransactions}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            ) : filteredRecords.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">
                No recurring transactions found.
              </div>
            ) : (
              filteredRecords.map((item) => {
                const id = item._id || item.id;
                const isItemActive = item.isActive !== false;
                const isRowBusy = isLoading || busyId === id;

                return (
                  <div
                    key={id}
                    className="min-w-[540px] flex flex-row items-center justify-between gap-3 py-3 text-sm text-slate-700"
                  >
                    <div className="w-36 min-w-0">
                      <p className="font-medium text-slate-900 truncate">
                        {getItemTitle(item)}
                      </p>
                      <span
                        className={`text-xs font-medium capitalize ${item.type === "income" ? "text-emerald-600" : "text-blue-600"
                          }`}
                      >
                        {item.type}
                      </span>
                    </div>

                    <span className="w-24 font-semibold text-slate-900">
                      {formatCurrency(item.amount)}
                    </span>

                    <span className="w-24 text-slate-600 capitalize truncate">
                      {item.frequency}
                    </span>

                    <span className="w-28 text-slate-500">
                      {formatDate(item.nextDueDate)}
                    </span>

                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${isItemActive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                        }`}
                    >
                      {isItemActive ? "Active" : "Paused"}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => handleToggleActive(item)}
                        title={isItemActive ? "Pause recurring" : "Resume recurring"}
                        aria-label={isItemActive ? "Pause recurring" : "Resume recurring"}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
                      >
                        {isItemActive ? <Pause size={15} /> : <Play size={15} />}
                      </button>

                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => handleDelete(item)}
                        title="Delete recurring"
                        aria-label="Delete recurring"
                        className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 disabled:opacity-50 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Upcoming Transactions + Tip */}
        <div className="flex flex-col gap-4 lg:mt-10">
          <div className="w-full border border-slate-300 bg-white shadow-sm rounded-xl overflow-hidden">
            <div className="bg-slate-100 px-4 py-3 flex items-center gap-3 border-b border-slate-200">
              <img
                src={schedule}
                alt="Upcoming transactions"
                className="w-6 h-6 object-contain"
              />
              <h2 className="font-bold text-lg text-slate-900">
                Upcoming Transactions
              </h2>
            </div>
            <div className="p-4 flex flex-col divide-y divide-slate-200 text-sm">
              {upcomingTransactions.length === 0 ? (
                <p className="text-slate-500">No upcoming transactions scheduled.</p>
              ) : (
                upcomingTransactions.map((due) => (
                  <div
                    key={due._id || due.id}
                    className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-slate-800 font-medium">
                        {getItemTitle(due)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDate(due.nextDueDate)}
                      </p>
                    </div>
                    <span className="font-semibold text-slate-900">
                      {formatCurrency(due.amount)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="w-full p-4 border border-blue-200 bg-blue-50 rounded-xl">
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Stay on track
            </h2>
            <p className="text-sm text-slate-600">
              Recurring rules automate regular bills and income so nothing slips past its due date.
            </p>
          </div>
        </div>
      </div>

      <RecurringForm
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSave={handleSaveRecurring}
      />
    </div>
  );
};

export default Recurring;