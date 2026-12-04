import { useEffect, useMemo, useState } from "react";
import {
  BellRing, Wallet, CalendarDays, Trophy,
  TrendingUp, ChartNoAxesColumnIncreasing, CirclePlus, Plus, Search,
  FileText, Trash2, Lightbulb, Briefcase, Gift,
} from "lucide-react";
import axiosInstance from "../api/axiosIntance.js";

const INCOME_SOURCES = [
  "Salary", "Freelance", "Business", "Investment", "Scholarship", "Gift",
];

const getTodayLocalDate = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

const toDateInputValue = (value) => {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const formatDisplayDate = (value) => {
  const iso = toDateInputValue(value);
  if (!iso) return "—";
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
  });
};

const formatRupees = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const normalizeIncome = (item) => {
  const date = toDateInputValue(item.date);
  return {
    id: item._id || item.id,
    date,
    displayDate: formatDisplayDate(date),
    source: item.source || "Other",
    amount: Number(item.amount || 0),
    description: item.description || `${item.source || "Income"} income`,
  };
};

const extractIncomeList = (responseData) => {
  // Supports common API response shapes: array, { data: [] }, { incomes: [] }, { items: [] }.
  const candidates = [
    responseData,
    responseData?.data,
    responseData?.incomes,
    responseData?.items,
    responseData?.data?.incomes,
    responseData?.data?.items,
  ];
  return candidates.find(Array.isArray) || [];
};

const getSourceBadge = (source) => {
  switch (source) {
    case "Salary": return { icon: CalendarDays, wrapper: "bg-amber-100 text-amber-700" };
    case "Freelance": return { icon: Briefcase, wrapper: "bg-orange-100 text-orange-700" };
    case "Investment": return { icon: TrendingUp, wrapper: "bg-emerald-100 text-emerald-700" };
    case "Gift": return { icon: Gift, wrapper: "bg-pink-100 text-pink-700" };
    default: return { icon: Wallet, wrapper: "bg-blue-100 text-blue-700" };
  }
};

const buildMonthlyChart = (transactions, timeframe) => {
  const now = new Date();
  const count = timeframe === "Last 3 Months" ? 3 : timeframe === "Last 6 Months" ? 6 : 5;
  const months = [];
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    months.push({
      key,
      label: date.toLocaleDateString("en-GB", { month: "short" }),
      value: 0,
    });
  }
  transactions.forEach((tx) => {
    const key = tx.date?.slice(0, 7);
    const month = months.find((item) => item.key === key);
    if (month) month.value += tx.amount;
  });
  return months;
};

const IncomeOverviewChart = ({ data }) => {
  const width = 560, height = 220;
  const padLeft = 42, padRight = 18, padTop = 18, padBottom = 32;
  const plotW = width - padLeft - padRight, plotH = height - padTop - padBottom;
  const maxVal = Math.max(1, ...data.map((item) => item.value));
  const roundedMax = Math.ceil(maxVal / 1000) * 1000 || 1000;
  const ticks = [4, 3, 2, 1, 0].map((n) => (roundedMax / 4) * n);
  const points = data.map((item, index) => ({
    ...item,
    x: data.length === 1 ? padLeft + plotW / 2 : padLeft + (index / (data.length - 1)) * plotW,
    y: padTop + (1 - item.value / roundedMax) * plotH,
  }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${points[0].x} ${padTop + plotH} Z`
    : "";
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-60 w-full" role="img" aria-label="Monthly income chart">
      <defs>
        <linearGradient id="incomeAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {ticks.map((tick) => {
        const y = padTop + (1 - tick / roundedMax) * plotH;
        return <g key={tick}>
          <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#e2e8f0" />
          <text x={padLeft - 9} y={y + 4} textAnchor="end" className="fill-slate-500 text-[10px]">
            {tick === 0 ? "0" : `${Math.round(tick / 1000)}k`}
          </text>
        </g>;
      })}
      {areaPath && <path d={areaPath} fill="url(#incomeAreaGrad)" />}
      {linePath && <path d={linePath} fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
      {points.map((point) => <g key={point.key}>
        <circle cx={point.x} cy={point.y} r="4.5" fill="#16a34a" stroke="white" strokeWidth="2" />
        <text x={point.x} y={height - 8} textAnchor="middle" className="fill-slate-500 text-[11px]">{point.label}</text>
      </g>)}
    </svg>
  );
};

const Income = ({ onAddIncome }) => {
  const [transactions, setTransactions] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [timeframe, setTimeframe] = useState("Last 6 Months");
  const [source, setSource] = useState("Salary");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(getTodayLocalDate);
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchIncomes = async () => {
    setIsLoading(true);
    setLoadError("");
    try {
      // Assumes GET /income returns the authenticated user's income records.
      const response = await axiosInstance.get("/income", { params: { page: 1, limit: 100 } });
      const records = extractIncomeList(response.data).map(normalizeIncome);
      setTransactions(records.sort((a, b) => b.date.localeCompare(a.date)));
    } catch (error) {
      console.error("Failed to load income:", error);
      setLoadError(error.response?.data?.message || "Unable to load income records.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchIncomes(); }, []);

  const validate = () => {
    const nextErrors = {};
    const numericAmount = Number(amount);
    if (!source) nextErrors.source = "Please select an income source.";
    if (!amount.trim() || !Number.isFinite(numericAmount) || numericAmount < 1) {
      nextErrors.amount = "Enter an amount of at least ₹1.";
    }
    if (!date) nextErrors.date = "Please select a date.";
    else if (date > getTodayLocalDate()) nextErrors.date = "Future dates are not allowed.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const resetForm = () => {
    setSource("Salary");
    setAmount("");
    setDate(getTodayLocalDate());
    setDescription("");
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage("");
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      const response = await axiosInstance.post("/income", {
        source,
        amount: Number(amount),
        date,
        description: description.trim() || `${source} income`,
      });
      const payload = response.data?.data ?? response.data?.income ?? response.data;
      const created = normalizeIncome(payload);
      if (created.id) setTransactions((prev) => [created, ...prev.filter((item) => item.id !== created.id)]);
      else await fetchIncomes();
      onAddIncome?.(created);
      resetForm();
      setSuccessMessage("Income added successfully.");
    } catch (error) {
      console.error("Failed to add income:", error);
      setErrors((prev) => ({ ...prev, submit: error.response?.data?.message || "Failed to add income. Please try again." }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (income) => {
    if (!income.id) return;
    if (!window.confirm(`Delete ${income.source} income of ${formatRupees(income.amount)}?`)) return;
    setDeletingId(income.id);
    setLoadError("");
    try {
      // Assumes DELETE /income/:id is available in your backend.
      await axiosInstance.delete(`/income/${income.id}`);
      setTransactions((prev) => prev.filter((item) => item.id !== income.id));
      setSuccessMessage("Income deleted successfully.");
    } catch (error) {
      console.error("Failed to delete income:", error);
      setLoadError(error.response?.data?.message || "Failed to delete income.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return transactions;
    return transactions.filter((tx) =>
      [tx.source, tx.description, tx.displayDate, String(tx.amount)].some((value) => String(value).toLowerCase().includes(query))
    );
  }, [searchQuery, transactions]);

  const chartData = useMemo(() => buildMonthlyChart(transactions, timeframe), [transactions, timeframe]);

  const stats = useMemo(() => {
    const total = transactions.reduce((sum, tx) => sum + tx.amount, 0);
    const monthly = {};
    transactions.forEach((tx) => {
      const key = tx.date?.slice(0, 7);
      if (key) monthly[key] = (monthly[key] || 0) + tx.amount;
    });
    const monthKeys = Object.keys(monthly).sort();
    const average = monthKeys.length ? total / monthKeys.length : 0;
    const highestKey = monthKeys.reduce((best, key) => !best || monthly[key] > monthly[best] ? key : best, "");
    const now = new Date();
    const currentKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const previousDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const previousKey = `${previousDate.getFullYear()}-${String(previousDate.getMonth() + 1).padStart(2, "0")}`;
    const difference = (monthly[currentKey] || 0) - (monthly[previousKey] || 0);
    const highestLabel = highestKey ? new Date(`${highestKey}-01T00:00:00`).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : "No income yet";
    return [
      { title: "Total Income", value: formatRupees(total), subtext: `${transactions.length} records`, icon: Wallet, style: "border-emerald-200/80 bg-emerald-50/70", iconStyle: "bg-emerald-100 text-emerald-700", valueStyle: "text-slate-900" },
      { title: "Average Monthly", value: formatRupees(average), subtext: `${monthKeys.length} months with income`, icon: ChartNoAxesColumnIncreasing, style: "border-sky-200/80 bg-sky-50/70", iconStyle: "bg-sky-100 text-blue-600", valueStyle: "text-slate-900" },
      { title: "Highest Income Month", value: formatRupees(highestKey ? monthly[highestKey] : 0), subtext: highestLabel, icon: Trophy, style: "border-purple-200/80 bg-purple-50/70", iconStyle: "bg-purple-100 text-purple-600", valueStyle: "text-slate-900" },
      { title: "This Month vs Last", value: `${difference >= 0 ? "+" : "-"}${formatRupees(Math.abs(difference))}`, subtext: "Compared with previous calendar month", icon: TrendingUp, style: "border-teal-200/80 bg-teal-50/70", iconStyle: "bg-emerald-100 text-emerald-700", valueStyle: difference >= 0 ? "text-emerald-600" : "text-rose-600" },
    ];
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6">
      <header className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search income..." className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3.5 text-sm shadow-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20" />
        </div>
        <button type="button" aria-label="Notifications" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-200/60"><BellRing size={20} /></button>
      </header>

      <main className="mt-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600"><Wallet size={24} /></div>
            <div><h1 className="text-2xl font-bold tracking-tight text-slate-900">Income</h1><p className="text-sm text-slate-500">Track and manage your income sources</p></div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600"><CalendarDays size={16} /> Current month and historical income</div>
        </div>

        {loadError && <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"><span>{loadError}</span><button onClick={fetchIncomes} className="font-semibold underline">Retry</button></div>}
        {successMessage && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{successMessage}</p>}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return <div key={item.title} className={`flex items-center gap-3.5 rounded-2xl border p-4 shadow-sm transition hover:shadow-sm ${item.style}`}>
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.iconStyle}`}><Icon size={22} /></div>
              <div className="min-w-0"><p className="truncate text-xs font-medium text-slate-600">{item.title}</p><p className={`mt-0.5 text-xl font-bold tracking-tight ${item.valueStyle}`}>{isLoading ? "Loading..." : item.value}</p><p className="mt-0.5 text-xs text-slate-500">{item.subtext}</p></div>
            </div>;
          })}
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2"><ChartNoAxesColumnIncreasing size={18} className="text-blue-600" /><h2 className="text-base font-bold text-slate-900">Income Overview</h2></div>
              <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-xs font-medium">
                {["This Month", "Last 3 Months", "Last 6 Months"].map((tab) => <button key={tab} type="button" onClick={() => setTimeframe(tab)} className={`rounded-full px-3 py-1 transition ${timeframe === tab ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>{tab}</button>)}
              </div>
            </div>
            <div className="mt-4">{isLoading ? <p className="py-20 text-center text-sm text-slate-500">Loading chart...</p> : chartData.every((item) => item.value === 0) ? <p className="py-20 text-center text-sm text-slate-500">No income recorded in this period.</p> : <IncomeOverviewChart data={chartData} />}</div>
          </section>

          <aside className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm lg:col-span-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900"><CirclePlus size={19} className="text-blue-600" />Add Income</h2>
            <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3.5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1"><label htmlFor="source" className="text-xs font-semibold text-slate-700">Source *</label><select id="source" value={source} onChange={(e) => setSource(e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"><option value="">Select source</option>{INCOME_SOURCES.map((item) => <option key={item}>{item}</option>)}</select>{errors.source && <p className="text-xs text-rose-600">{errors.source}</p>}</div>
                <div className="flex flex-col gap-1"><label htmlFor="amount" className="text-xs font-semibold text-slate-700">Amount *</label><div className="flex h-10 overflow-hidden rounded-lg border border-slate-200"><span className="flex items-center border-r bg-slate-50 px-3 text-sm text-slate-500">₹</span><input id="amount" type="number" min="1" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" className="w-full px-3 text-sm focus:outline-none" /></div>{errors.amount && <p className="text-xs text-rose-600">{errors.amount}</p>}</div>
              </div>
              <div className="flex flex-col gap-1"><label htmlFor="date" className="text-xs font-semibold text-slate-700">Date *</label><input id="date" type="date" max={getTodayLocalDate()} value={date} onChange={(e) => setDate(e.target.value)} className="h-10 w-full max-w-xs rounded-lg border border-slate-200 px-3 text-sm" />{errors.date && <p className="text-xs text-rose-600">{errors.date}</p>}</div>
              <div className="flex flex-col gap-1"><label htmlFor="description" className="text-xs font-semibold text-slate-700">Description (Optional)</label><input id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Monthly salary" className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm" /></div>
              {errors.submit && <p className="text-xs text-rose-600">{errors.submit}</p>}
              <div className="mt-1 grid grid-cols-2 gap-3"><button type="button" onClick={resetForm} disabled={isSubmitting} className="h-10 rounded-lg border border-slate-200 bg-slate-100 text-sm font-semibold text-slate-700 hover:bg-slate-200 disabled:opacity-50">Reset</button><button type="submit" disabled={isSubmitting} className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"><Plus size={16} />{isSubmitting ? "Adding..." : "Add Income"}</button></div>
            </form>
          </aside>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm lg:col-span-8">
            <div className="flex items-center gap-2"><FileText size={18} className="text-blue-600" /><h2 className="text-base font-bold text-slate-900">Recent Income Transactions</h2></div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-162.5 border-collapse text-left text-sm">
                <thead><tr className="border-b border-slate-100 text-xs text-slate-400"><th className="pb-2.5 font-medium">Date</th><th className="pb-2.5 font-medium">Source</th><th className="pb-2.5 font-medium">Amount</th><th className="pb-2.5 font-medium">Description</th><th className="pb-2.5 text-center font-medium">Action</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {isLoading ? <tr><td colSpan={5} className="py-8 text-center text-slate-500">Loading income records...</td></tr> : filteredTransactions.map((tx) => {
                    const badge = getSourceBadge(tx.source); const BadgeIcon = badge.icon;
                    return <tr key={tx.id} className="hover:bg-slate-50/80">
                      <td className="py-3 text-xs text-slate-600">{tx.displayDate}</td>
                      <td className="py-3"><div className="flex items-center gap-2.5"><span className={`flex h-7 w-7 items-center justify-center rounded-lg ${badge.wrapper}`}><BadgeIcon size={14} /></span><span className="font-medium text-slate-800">{tx.source}</span></div></td>
                      <td className="py-3 font-semibold text-emerald-600">+ {formatRupees(tx.amount)}</td>
                      <td className="py-3 text-slate-600">{tx.description}</td>
                      <td className="py-3"><div className="flex justify-center"><button type="button" aria-label={`Delete ${tx.source} income`} disabled={deletingId === tx.id} onClick={() => handleDelete(tx)} className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 disabled:opacity-50"><Trash2 size={13} /></button></div></td>
                    </tr>;
                  })}
                  {!isLoading && filteredTransactions.length === 0 && <tr><td colSpan={5} className="py-8 text-center text-sm text-slate-500">{transactions.length ? "No income transactions match your search." : "No income records yet. Add your first income above."}</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
          <aside className="flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-200/80 bg-linear-to-br from-emerald-50 to-green-100/70 p-5 shadow-sm lg:col-span-4">
            <div><div className="flex items-center gap-2"><Lightbulb size={19} className="text-amber-500" /><h2 className="text-base font-bold text-slate-900">Money Tip</h2></div><p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-700">Build multiple income streams by developing skills and tracking every source consistently.</p></div>
            <div className="mt-6 flex justify-end"><div className="flex items-center gap-2 rounded-2xl border border-emerald-300/70 bg-white/80 px-3.5 py-2 text-xs font-semibold text-emerald-800"><Wallet size={16} />Grow Multiple Streams</div></div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Income;
