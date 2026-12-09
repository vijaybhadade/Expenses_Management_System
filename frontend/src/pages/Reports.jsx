import { useState } from "react";
import { CalendarDays } from "lucide-react";

import profit from "../assets/profits.png";
import totalIncomeIcon from "../assets/percent.png";
import totalExpenseIcon from "../assets/down-right-arrow.png";
import savingIcon from "../assets/wallet.png";
import rateIcon from "../assets/profits.png";
import chartIcon from "../assets/data-management.png";
import trophy from "../assets/trophy.png";
import excel from "../assets/excel-file.png";
import pdf from "../assets/pdf.png";
import schedule from "../assets/schedule.png";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Tooltip,
  Legend,
  LabelList,
  CartesianGrid,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLOR_SUMMARY = [
  { bg: "bg-green-50", text: "text-blue-700", border: "border-blue-200" },
  { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
];

const COMPARISON_DATA = [
  { month: "Jul", income: 28000, expense: 18000 },
  { month: "Aug", income: 30000, expense: 21000 },
  { month: "Sep", income: 27000, expense: 19000 },
  { month: "Oct", income: 32000, expense: 22000 },
  { month: "Nov", income: 30000, expense: 20000 },
  { month: "Dec", income: 33000, expense: 18000 },
];

const EXPENSE_DATA = [
  { category: "Food & Dining", amount: 4000 },
  { category: "Shopping", amount: 3000 },
  { category: "Housing & Rent", amount: 4000 },
  { category: "Gift", amount: 2000 },
];

const COLORS = ["#3B82F6", "#F59E0B", "#10B981", "#A78BFA"];

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatCurrency = (value) => {
  if (typeof value !== "number") return value;

  const kValue = value / 1000;
  return `₹${Number.isInteger(kValue) ? kValue : kValue.toFixed(1)}k`;
};

const Reports = () => {
  const [period, setPeriod] = useState("6month");

  const totalIncome = COMPARISON_DATA.reduce(
    (sum, item) => sum + Number(item.income || 0),
    0
  );
  const totalExpense = COMPARISON_DATA.reduce(
    (sum, item) => sum + Number(item.expense || 0),
    0
  );
  const netSavings = totalIncome - totalExpense;
  const savingRate =
    totalIncome > 0 ? `${((netSavings / totalIncome) * 100).toFixed(1)}%` : "0.0%";

  const reportSummary = [
    { img: totalIncomeIcon, title: "Total Income", price: totalIncome },
    { img: totalExpenseIcon, title: "Total Expense", price: totalExpense },
    { img: savingIcon, title: "Net Savings", price: netSavings },
    { img: rateIcon, title: "Savings Rate", percent: savingRate },
  ];

  const totalCategoryExpense = EXPENSE_DATA.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const handleCSV = () => {
    alert("CSV export will be implemented soon!");
  };

  const handlePDF = () => {
    alert("PDF export will be implemented soon!");
  };

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Page Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex flex-row gap-3 items-center p-2">
          <img
            src={profit}
            alt="Financial reports icon"
            className="h-12 w-12"
          />

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Financial Reports
            </h1>
            <p className="text-sm text-slate-500">
              Analyze your income and expenses
            </p>
          </div>
        </div>

        <div className="relative inline-flex items-center">
          <CalendarDays
            size={16}
            className="pointer-events-none absolute left-3 text-slate-600"
          />

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            aria-label="Filter by period"
            className="h-9 cursor-pointer font-bold rounded-md border border-slate-800 bg-white pl-9 pr-3 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="1month">Last 1 Month</option>
            <option value="6month">Last 6 Months</option>
            <option value="1year">Last 1 Year</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
        {reportSummary.map((item, index) => {
          const color = COLOR_SUMMARY[index % COLOR_SUMMARY.length];

          return (
            <div
              key={item.title}
              className={`p-4 rounded-xl border flex flex-row items-center gap-4 ${color.bg} ${color.border}`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-8 w-8 object-contain"
              />

              <div className="flex flex-col">
                <h2 className={`text-sm font-medium ${color.text}`}>
                  {item.title}
                </h2>

                <span className="text-xl font-bold text-slate-900">
                  {item.percent ?? formatINR(item.price)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Graphs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        {/* Income vs Expense */}
        <div className="flex flex-col h-96 w-full border border-slate-300 shadow rounded-lg p-4 bg-white">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={profit}
              alt="Income and expense icon"
              className="h-8 w-8 object-contain"
            />

            <div className="flex flex-col">
              <h2 className="font-bold text-xl text-slate-900">
                Income vs Expense
              </h2>

              <span className="text-sm text-slate-500">
                Monthly financial comparison
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={COMPARISON_DATA}
                margin={{ top: 20, right: 12, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis
                  domain={[0, "auto"]}
                  tickFormatter={formatCurrency}
                  tickCount={5}
                />

                <Tooltip formatter={(value) => formatCurrency(value)} />

                <Legend />

                <Bar
                  dataKey="income"
                  name="Income"
                  fill="#16a34a"
                  radius={[6, 6, 0, 0]}
                >
                  <LabelList
                    dataKey="income"
                    position="top"
                    formatter={formatCurrency}
                    fontSize={11}
                  />
                </Bar>

                <Bar
                  dataKey="expense"
                  name="Expense"
                  fill="#dc2626"
                  radius={[6, 6, 0, 0]}
                >
                  <LabelList
                    dataKey="expense"
                    position="top"
                    formatter={formatCurrency}
                    fontSize={11}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense By Category */}
        <div className="flex flex-col min-h-[380px] w-full border border-slate-300 shadow rounded-lg p-4 bg-white">
          <div className="flex flex-row items-center gap-3 mb-3">
            <img
              src={chartIcon}
              alt="Expense chart icon"
              className="h-8 w-8 object-contain"
            />

            <div className="flex flex-col">
              <h2 className="font-bold text-xl text-slate-900">
                Expense By Category
              </h2>

              <span className="text-sm text-slate-500">
                Understand where money goes
              </span>
            </div>
          </div>

          {/* Left Breakdown + Right Donut */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 flex-1 items-center">
            {/* LEFT: Category Details */}
            <div className="flex flex-col justify-center gap-4 min-w-0">
              <h3 className="text-sm font-semibold text-slate-600">
                Category Breakdown
              </h3>

              {EXPENSE_DATA.map((item, index) => {
                const percentage = totalCategoryExpense
                  ? ((item.amount / totalCategoryExpense) * 100).toFixed(1)
                  : "0.0";

                return (
                  <div
                    key={item.category}
                    className="flex items-center gap-2"
                  >
                    <div
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{
                        backgroundColor: COLORS[index % COLORS.length],
                      }}
                    />

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">
                        {item.category}
                      </p>

                      <p className="text-xs text-slate-400">
                        {formatINR(item.amount)}
                      </p>
                    </div>

                    <span className="text-sm font-bold text-slate-800">
                      {percentage}%
                    </span>
                  </div>
                );
              })}
            </div>

            {/* RIGHT: Donut Chart */}
            <div className="relative w-full h-[260px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={EXPENSE_DATA}
                    dataKey="amount"
                    nameKey="category"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                    cx="50%"
                    cy="50%"
                  >
                    {EXPENSE_DATA.map((item, index) => (
                      <Cell
                        key={item.category}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value, name) => {
                      const numericValue = Number(value) || 0;

                      const percentage = totalCategoryExpense
                        ? (
                            (numericValue / totalCategoryExpense) *
                            100
                          ).toFixed(1)
                        : "0.0";

                      return [
                        `${formatINR(numericValue)} (${percentage}%)`,
                        name,
                      ];
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Total Expense */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs text-slate-500">
                  Total Expense
                </span>

                <span className="text-lg font-bold text-slate-900">
                  {formatINR(totalCategoryExpense)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Cards */}
      <div className="footer grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        <div className="flex flex-col border border-slate-300 shadow rounded-lg p-4 bg-white">
          <div className="flex flex-row gap-3 items-center mb-4">
            <img src={trophy} alt="Trophy icon" className="h-8 w-8 object-contain" />
            <div className="flex flex-col">
              <h2 className="font-bold text-xl text-slate-700">Top Spending Category</h2>
              <span className="text-sm text-slate-400">Your biggest expense categories</span>
            </div>
          </div>

          <ul className="flex flex-col gap-3">
            {[...EXPENSE_DATA]
              .sort((a, b) => Number(b.amount) - Number(a.amount))
              .slice(0, 3)
              .map((item) => (
                <li
                  key={item.category}
                  className="flex justify-between items-center border-b border-slate-100 pb-2 last:border-none last:pb-0"
                >
                  <span className="font-medium text-slate-700">{item.category}</span>
                  <span className="font-semibold text-slate-900">
                    {formatINR(item.amount)}
                  </span>
                </li>
              ))}
          </ul>
        </div>

        <div className="flex flex-col border border-slate-300 shadow rounded-lg p-4 bg-white">
          <div className="flex flex-row gap-3 items-center mb-4">
            <img src={schedule} alt="Monthly schedule icon" className="h-8 w-8 object-contain" />
            <div className="flex flex-col">
              <h2 className="font-bold text-xl text-slate-700">Monthly Summary</h2>
              <span className="text-sm text-slate-400">Your monthly income, expenses and savings</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-600 bg-slate-100">
                  <th className="py-2.5 px-3 font-semibold rounded-tl-lg">Month</th>
                  <th className="py-2.5 px-3 font-semibold">Income</th>
                  <th className="py-2.5 px-3 font-semibold">Expense</th>
                  <th className="py-2.5 px-3 font-semibold rounded-tr-lg">Savings</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_DATA.map((item) => {
                  const rowSaving = Number(item.income) - Number(item.expense);
                  return (
                    <tr
                      key={item.month}
                      className="border-b border-slate-100 last:border-none hover:bg-slate-50"
                    >
                      <td className="py-2.5 px-3 font-medium text-slate-700">{item.month}</td>
                      <td className="py-2.5 px-3 text-emerald-700 font-medium">{formatINR(item.income)}</td>
                      <td className="py-2.5 px-3 text-rose-600 font-medium">{formatINR(item.expense)}</td>
                      <td
                        className={`py-2.5 px-3 font-semibold ${
                          rowSaving >= 0 ? "text-slate-800" : "text-rose-600"
                        }`}
                      >
                        {formatINR(rowSaving)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col border border-slate-300 shadow rounded-lg p-4 bg-white">
          <h2 className="text-2xl font-bold text-slate-700">Export Reports</h2>
          <span className="text-slate-500">Download your financial report for offline use.</span>
          <div className="gap-2 my-3">
            <button
              type="button"
              onClick={handleCSV}
              className="border border-green-500 bg-green-200 flex gap-2 text-green-800 font-bold py-3 px-6 rounded-2xl my-3 hover:cursor-pointer transition-transform duration-100 active:scale-95"
            >
              <img src={excel} alt="excel" className="h-8 w-8 object-contain" /> Export CSV
            </button>
            <button
              type="button"
              onClick={handlePDF}
              className="border border-red-500 bg-red-200 flex gap-2 text-red-800 font-bold py-3 px-6 rounded-2xl hover:cursor-pointer transition-transform duration-100 active:scale-95"
            >
              <img src={pdf} alt="pdf" className="h-8 w-8 object-contain" /> Export PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;