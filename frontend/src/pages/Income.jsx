import {
  BellRing,
  Wallet,
  CalendarDays,
  ChevronDown,
  ArrowUp,
  Trophy,
  TrendingUp,
  ChartNoAxesColumnIncreasing,
  CirclePlus,
  Plus,
  Search,
  FileText,
  Pencil,
  Trash2,
  Lightbulb,
  Briefcase,
  Gift,
} from "lucide-react";
import { useMemo, useState } from "react";
import axiosInstance from "../api/axiosIntance.js"; // Update path to match your project

const INCOME_SOURCES = [
  "Salary",
  "Freelance",
  "Business",
  "Scholarship",
  "Investment",
  "Gift",
];

const CHART_SERIES = {
  "This Month": [
    { label: "Jun", value: 44 },
    { label: "Jul", value: 58 },
    { label: "Aug", value: 72 },
    { label: "Sep", value: 54 },
    { label: "Oct", value: 60 },
  ],
  "Last 3 Months": [
    { label: "Aug", value: 72 },
    { label: "Sep", value: 54 },
    { label: "Oct", value: 60 },
  ],
  "Last 6 Months": [
    { label: "May", value: 48 },
    { label: "Jun", value: 44 },
    { label: "Jul", value: 58 },
    { label: "Aug", value: 72 },
    { label: "Sep", value: 54 },
    { label: "Oct", value: 60 },
  ],
};

const INITIAL_TRANSACTIONS = [
  {
    id: "tx-1",
    date: "2026-11-26",
    displayDate: "26 Nov 2026",
    source: "Salary",
    amount: 60000,
    description: "Monthly salary",
  },
  {
    id: "tx-2",
    date: "2026-10-15",
    displayDate: "15 Oct 2026",
    source: "Freelance",
    amount: 15000,
    description: "Web development",
  },
  {
    id: "tx-3",
    date: "2026-09-10",
    displayDate: "10 Sep 2026",
    source: "Investment",
    amount: 8000,
    description: "Mutual Fund",
  },
  {
    id: "tx-4",
    date: "2026-08-05",
    displayDate: "05 Aug 2026",
    source: "Gift",
    amount: 5000,
    description: "Birthday gift",
  },
];

const getTodayLocalDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (isoDate) => {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatMonthLabel = (monthKey) => {
  if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey)) return "";
  const parsed = new Date(`${monthKey}-01T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "";
  return `(${parsed.toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  })})`;
};

const getSourceBadge = (source) => {
  switch (source) {
    case "Salary":
      return {
        icon: CalendarDays,
        wrapper: "bg-amber-100 text-amber-700",
      };
    case "Freelance":
      return {
        icon: Briefcase,
        wrapper: "bg-orange-100 text-orange-700",
      };
    case "Investment":
      return {
        icon: TrendingUp,
        wrapper: "bg-emerald-100 text-emerald-700",
      };
    case "Gift":
      return {
        icon: Gift,
        wrapper: "bg-pink-100 text-pink-700",
      };
    default:
      return {
        icon: Wallet,
        wrapper: "bg-blue-100 text-blue-700",
      };
  }
};

const IncomeOverviewChart = ({ data }) => {
  const width = 560;
  const height = 220;
  const padLeft = 42;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 32;
  const maxVal = 80;
  const ticks = [80, 60, 40, 20, 0];

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = data.map((d, idx) => {
    const x =
      data.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (data.length - 1)) * plotW;
    const y = padTop + (1 - Math.min(d.value, maxVal) / maxVal) * plotH;
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
          padTop + plotH
        ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`
      : "";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-60 w-full overflow-visible"
      role="img"
      aria-label="Income overview chart"
    >
      <defs>
        <linearGradient id="incomeAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {ticks.map((tick) => {
        const y = padTop + (1 - tick / maxVal) * plotH;
        return (
          <g key={tick}>
            <line
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <text
              x={padLeft - 10}
              y={y + 4}
              textAnchor="end"
              className="fill-slate-500 text-[11px]"
            >
              {tick === 0 ? "0" : `${tick}k`}
            </text>
          </g>
        );
      })}

      {areaPath && <path d={areaPath} fill="url(#incomeAreaGrad)" />}
      {linePath && (
        <path
          d={linePath}
          fill="none"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {points.map((p) => (
        <g key={p.label}>
          <circle
            cx={p.x}
            cy={p.y}
            r="4.5"
            fill="#16a34a"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <text
            x={p.x}
            y={height - 8}
            textAnchor="middle"
            className="fill-slate-500 text-[11px]"
          >
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

const Income = ({ onAddIncome }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [timeframe, setTimeframe] = useState("This Month");
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state elements
  const [source, setSource] = useState("Salary");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  const minDate = getTodayLocalDate();

  const validate = () => {
    const newErrors = {};

    if (!source) {
      newErrors.source = "Please select an income source!";
    }

    const numericAmount = Number(amount);
    if (
      amount.trim() === "" ||
      Number.isNaN(numericAmount) ||
      numericAmount <= 0
    ) {
      newErrors.amount = "Please enter an amount greater than 0.";
    }

    if (!date) {
      newErrors.date = "Please select a date!";
    } else if (date < minDate) {
      newErrors.date =
        "Past dates are not allowed. Select today or a future date.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setSource("Salary");
    setAmount("");
    setDate("");
    setDescription("");
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await axiosInstance.post("/income", {
        amount: Number(amount),
        source,
        date,
        description: description.trim(),
      });

      const created = response.data?.data ?? response.data;
      const resolvedDate = created?.date ? created.date.slice(0, 10) : date;

      const newIncome = {
        id: created?._id ?? created?.id ?? crypto.randomUUID(),
        date: resolvedDate,
        displayDate: formatDisplayDate(resolvedDate),
        source: created?.source ?? source,
        amount: Number(created?.amount ?? amount),
        description:
          (created?.description ?? description.trim()) || `${source} income`,
      };

      setTransactions((prev) => [newIncome, ...prev]);
      onAddIncome?.(newIncome);
      handleReset();
    } catch (error) {
      console.error("Failed to add income:", error);
      setErrors((prev) => ({
        ...prev,
        submit:
          error.response?.data?.message ||
          "Failed to add income. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return transactions;
    return transactions.filter(
      (tx) =>
        tx.source.toLowerCase().includes(q) ||
        tx.description.toLowerCase().includes(q) ||
        tx.displayDate.toLowerCase().includes(q) ||
        String(tx.amount).includes(q)
    );
  }, [searchQuery, transactions]);

  const stats = useMemo(() => {
    const totalIncome = transactions.reduce(
      (sum, tx) => sum + Number(tx.amount || 0),
      0
    );

    const monthlyTotals = {};
    transactions.forEach((tx) => {
      const monthKey = tx.date ? tx.date.slice(0, 7) : "";
      if (!monthKey) return;
      monthlyTotals[monthKey] =
        (monthlyTotals[monthKey] || 0) + Number(tx.amount || 0);
    });

    const sortedMonths = Object.keys(monthlyTotals).sort();
    const monthValues = sortedMonths.map((m) => monthlyTotals[m]);

    const averageMonthly =
      monthValues.length > 0
        ? Math.round(totalIncome / monthValues.length)
        : 0;

    let highestAmount = 0;
    let highestMonthKey = "";
    sortedMonths.forEach((m) => {
      if (monthlyTotals[m] > highestAmount) {
        highestAmount = monthlyTotals[m];
        highestMonthKey = m;
      }
    });

    const latestMonthKey = sortedMonths[sortedMonths.length - 1] || "";
    const prevMonthKey = sortedMonths[sortedMonths.length - 2] || "";
    const latestMonthTotal = latestMonthKey ? monthlyTotals[latestMonthKey] : 0;
    const prevMonthTotal = prevMonthKey ? monthlyTotals[prevMonthKey] : 0;
    const diff = latestMonthTotal - prevMonthTotal;

    const diffSign = diff >= 0 ? "+" : "-";
    const diffFormatted = `${diffSign}₹${Math.abs(diff).toLocaleString("en-IN")}`;

    return [
      {
        title: "Total Income",
        value: `₹${totalIncome.toLocaleString("en-IN")}`,
        subtext: "12%",
        showTrend: true,
        icon: Wallet,
        cardStyle: "border-emerald-200/80 bg-emerald-50/70",
        iconWrapperStyle: "bg-emerald-100 text-emerald-700",
        valueStyle: "text-slate-900",
      },
      {
        title: "Average Monthly",
        value: `₹${averageMonthly.toLocaleString("en-IN")}`,
        subtext: "8%",
        showTrend: true,
        icon: ChartNoAxesColumnIncreasing,
        cardStyle: "border-sky-200/80 bg-sky-50/70",
        iconWrapperStyle: "bg-sky-100 text-blue-600",
        valueStyle: "text-slate-900",
      },
      {
        title: "Highest Income",
        value: `₹${highestAmount.toLocaleString("en-IN")}`,
        subtext: formatMonthLabel(highestMonthKey),
        showTrend: false,
        icon: Trophy,
        cardStyle: "border-purple-200/80 bg-purple-50/70",
        iconWrapperStyle: "bg-purple-100 text-purple-600",
        valueStyle: "text-slate-900",
      },
      {
        title: "This Month vs Last",
        value: diffFormatted,
        subtext: prevMonthKey
          ? `vs ${formatMonthLabel(prevMonthKey).replace(/[()]/g, "")}`
          : "No prior month",
        showTrend: diff >= 0,
        icon: TrendingUp,
        cardStyle: "border-teal-200/80 bg-teal-50/70",
        iconWrapperStyle: "bg-emerald-100 text-emerald-700",
        valueStyle: diff >= 0 ? "text-emerald-600" : "text-rose-600",
      },
    ];
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3.5 text-sm text-slate-900 shadow-2xs placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </div>
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-200/60"
        >
          <BellRing size={20} />
        </button>
      </header>

      <main className="mt-5 space-y-5">
        {/* Page Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <Wallet size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Income
              </h1>
              <p className="text-sm text-slate-500">
                Track and manage your income sources
              </p>
            </div>
          </div>

          <button
            type="button"
            className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50"
          >
            <CalendarDays size={16} className="text-slate-600" />
            <span>This Month</span>
            <ChevronDown size={16} className="text-slate-500" />
          </button>
        </div>

        {/* Summary Stats Grid */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-center gap-3.5 rounded-2xl border p-4 shadow-2xs transition hover:shadow-sm ${item.cardStyle}`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.iconWrapperStyle}`}
                >
                  <Icon size={22} strokeWidth={2.2} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-600">
                    {item.title}
                  </p>
                  <p
                    className={`mt-0.5 text-2xl font-bold tracking-tight ${item.valueStyle}`}
                  >
                    {item.value}
                  </p>
                  {item.subtext && (
                    <p
                      className={`mt-0.5 flex items-center gap-1 text-xs font-semibold ${
                        item.showTrend ? "text-emerald-600" : "text-slate-500"
                      }`}
                    >
                      {item.showTrend && (
                        <ArrowUp size={13} strokeWidth={2.75} />
                      )}
                      <span>{item.subtext}</span>
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        {/* Middle Grid: Income Overview + Add Income Form */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Panel: Income Overview Chart */}
          <section className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ChartNoAxesColumnIncreasing
                  size={18}
                  className="text-blue-600"
                />
                <h2 className="text-base font-bold text-slate-900">
                  Income Overview
                </h2>
              </div>

              <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1 text-xs font-medium">
                {Object.keys(CHART_SERIES).map((tab) => {
                  const active = timeframe === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setTimeframe(tab)}
                      className={`cursor-pointer rounded-full px-3 py-1 transition ${
                        active
                          ? "bg-blue-600 text-white shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <IncomeOverviewChart data={CHART_SERIES[timeframe]} />
            </div>
          </section>

          {/* Right Panel: Add Income Form */}
          <aside className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <CirclePlus
                size={19}
                strokeWidth={2.25}
                className="text-blue-600"
              />
              <span>Add Income</span>
            </h2>

            <form
              onSubmit={handleSubmit}
              onReset={handleReset}
              noValidate
              className="mt-4 flex flex-col gap-3.5"
            >
              {/* Source & Amount Row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="source"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Source <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="source"
                    name="source"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <optgroup label="Source">
                      {INCOME_SOURCES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {errors.source && (
                    <p className="text-xs text-red-600">{errors.source}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="amount"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Amount <span className="text-red-500">*</span>
                  </label>
                  <div className="flex h-10 overflow-hidden rounded-lg border border-slate-200 bg-white transition focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">
                    <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-500">
                      ₹
                    </span>
                    <input
                      id="amount"
                      name="amount"
                      type="number"
                      min="0"
                      step="any"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full px-3 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {errors.amount && (
                    <p className="text-xs text-red-600">{errors.amount}</p>
                  )}
                </div>
              </div>

              {/* Date Field (Past Dates Blocked via min={minDate} + validate()) */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="date"
                  className="text-xs font-semibold text-slate-700"
                >
                  Date <span className="text-red-500">*</span>
                </label>
                <div className="flex h-10 w-full max-w-xs overflow-hidden rounded-lg border border-slate-200 bg-white transition focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">
                  <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-slate-500">
                    <CalendarDays size={15} />
                  </span>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={minDate}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 text-sm font-medium text-slate-800 focus:outline-none"
                  />
                </div>
                {errors.date && (
                  <p className="text-xs text-red-600">{errors.date}</p>
                )}
              </div>

              {/* Description Field */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="description"
                  className="text-xs font-semibold text-slate-700"
                >
                  Description (Optional)
                </label>
                <input
                  id="description"
                  name="description"
                  type="text"
                  placeholder="e.g. Monthly salary"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              {errors.submit && (
                <p className="text-xs font-medium text-red-600">
                  {errors.submit}
                </p>
              )}

              {/* Form Actions */}
              <div className="mt-1 grid grid-cols-2 gap-3">
                <button
                  type="reset"
                  disabled={isSubmitting}
                  className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-slate-100 text-sm font-semibold text-slate-700 transition hover:bg-slate-200/80 disabled:opacity-50"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-emerald-600 text-sm font-semibold text-white shadow-2xs transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Plus size={16} strokeWidth={2.5} />
                  <span>{isSubmitting ? "Adding..." : "Add Income"}</span>
                </button>
              </div>
            </form>
          </aside>
        </div>

        {/* Bottom Grid: Recent Income Transactions + Money Tip */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Recent Income Transactions */}
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-8">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-blue-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Recent Income Transactions
                </h2>
              </div>
              <button
                type="button"
                className="cursor-pointer text-xs font-semibold text-blue-600 hover:underline"
              >
                View All →
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-540px border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-medium text-slate-400">
                    <th className="pb-2.5 font-medium">Date</th>
                    <th className="pb-2.5 font-medium">Source</th>
                    <th className="pb-2.5 font-medium">Amount</th>
                    <th className="pb-2.5 font-medium">Description</th>
                    <th className="pb-2.5 text-center font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTransactions.map((tx) => {
                    const badge = getSourceBadge(tx.source);
                    const BadgeIcon = badge.icon;
                    return (
                      <tr
                        key={tx.id}
                        className="transition hover:bg-slate-50/80"
                      >
                        <td className="py-3 text-xs text-slate-600">
                          {tx.displayDate}
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${badge.wrapper}`}
                            >
                              <BadgeIcon size={14} />
                            </span>
                            <span className="font-medium text-slate-800">
                              {tx.source}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 font-semibold text-emerald-600">
                          + ₹{tx.amount.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 text-slate-600">
                          {tx.description}
                        </td>
                        <td className="py-3">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              aria-label={`Edit ${tx.source}`}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${tx.source}`}
                              onClick={() => handleDeleteTransaction(tx.id)}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-rose-50 text-rose-500 transition hover:bg-rose-100"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredTransactions.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-6 text-center text-sm text-slate-500"
                      >
                        No income transactions match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Money Tip Card */}
          <aside className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-200/80 bg-linear-to-br from-emerald-50 to-green-100/70 p-5 shadow-2xs lg:col-span-4">
            <div>
              <div className="flex items-center gap-2">
                <Lightbulb size={19} className="text-amber-500" />
                <h2 className="text-base font-bold text-slate-900">
                  Money Tip
                </h2>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-700">
                Try to increase your income through additional skills or freelance
                work.
              </p>
            </div>

            <div className="mt-6 flex items-end justify-end">
              <div className="flex items-center gap-2 rounded-2xl border border-emerald-300/70 bg-white/80 px-3.5 py-2 text-xs font-semibold text-emerald-800 shadow-2xs">
                <Wallet size={16} className="text-amber-600" />
                <span>Grow Multiple Streams</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Income;