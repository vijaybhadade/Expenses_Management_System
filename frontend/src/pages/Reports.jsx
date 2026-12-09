{/* import hooks */ }
import { useState } from "react";


{/* import icons from lucide-react */ }
import {
  CalendarDays
} from "lucide-react";

{/* import images */ }
import profit from "../assets/profits.png";
import totalIncome from "../assets/percent.png";
import totalExpense from "../assets/down-right-arrow.png";
import saving from "../assets/wallet.png";
import rate from "../assets/profits.png"

{/* import charts components */ }

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Tooltip,
  Legend,
  LabelList,
  CartesianGrid,
  XAxis,
  YAxis
} from "recharts";

const Reports = () => {
  const [period, setPeriod] = useState();

  {/* report Data*/ }
  const reportSummary = [
    {
      img: totalIncome,
      title: "Total Income",
      price: 180000
    },
    {
      img: totalExpense,
      title: "Total Expense",
      price: 108000
    },
    {
      img: saving,
      title: "Net Savings",
      price: 72000
    },
    {
      img: rate,
      title: "Saving Rate",
      percent: "40%"
    }
  ];
  {/* report Color*/ }
  const colorSummary = [
    { bg: "bg-green-50", text: "text-blue-700", border: "border-blue-200" },
    { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
    { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
    { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  ];

  {/* currancy Format*/ }
  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

  {/* bar Graph Data*/ }

  const COMPARISON_DATA = [
    { month: "Jul", income: 28000, expense: 18000 },
    { month: "Aug", income: 30000, expense: 21000 },
    { month: "Sep", income: 27000, expense: 19000 },
    { month: "Oct", income: 32000, expense: 22000 },
    { month: "Nov", income: 30000, expense: 20000 },
    { month: "Dec", income: 33000, expense: 18000 },
  ];

  const formatCurrency = (value) => {
    if (typeof value !== "number") return value;
    const kValue = value / 1000;
    return `₹${Number.isInteger(kValue) ? kValue : kValue.toFixed(1)}k`;
  };

  return (
    <div className="max-h-screen bg-white ">
      <div className="top flex justify-between items-center">
        <div className="flex flex-row gap-2 p-2">
          <img src={profit} alt="" className=" h-12 w-12 " />
          <div>
            <span className="text-2xl font-bold">Finicial Reports</span>
            <p>Analyze your income and expenses</p>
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
            className="h-9 cursor-pointer rounded-md border mr-2 border-slate-800 bg-white pl-9 pr-3 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="1month">Last 1 Month</option>
            <option value="6month">Last 6 Months</option>
            <option value="1year">Last 1 Year</option>
          </select>
        </div>
      </div>

      { /*summaryCards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 m-6">
        {
          reportSummary.map((items, index) => {
            const color = colorSummary[index % colorSummary.length];

            return (
              <div
                key={index}
                className={`p-4 rounded-xl border flex flex-row gap-4 ${color.bg} ${color.border}`}
              >
                <img src={items.img} alt="" className="h-8 w-8" />
                <div className="flex flex-col">
                  <h3 className={`text-sm font-medium ${color.text}`}>
                    {items.title}
                  </h3>
                  <span className="text-xl font-bold">
                    {items.percent ?? formatINR(items.price)}
                  </span>
                </div>
              </div>
            );
          })}
      </div>

      {/*  middle  Graphs*/}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 m-6">
        <div className="flex flex-col h-96 w-full border border-slate-300 shadow rounded-lg p-4 bg-white">
          <div className="flex items-center gap-3 mb-3">
            {profit && (
              <img
                src={profit}
                alt="Income and expense icon"
                className="h-8 w-8 object-contain"
              />
            )}
            <div className="flex flex-col">
              <h1 className="font-bold text-xl text-slate-900">Income vs Expense</h1>
              <span className="text-sm text-slate-500">Monthly financial comparison</span>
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
                <YAxis domain={[0, 40000]} tickFormatter={formatCurrency} tickCount={5} />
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
      </div>
    </div >
  )
}

export default Reports
