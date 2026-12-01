import { useState } from "react";
import { CalendarDays, ChevronDown,ChartNoAxesColumnIncreasing } from "lucide-react";
import budgetImg from "../assets/budget.png";
import totalBudget from "../assets/wallet.png";
import totalSpent from "../assets/wallet (2).png";
import remaining from "../assets/accept.png";
import status from "../assets/exclamation.png";
import addBudget from "../assets/plus.png"
const budgetSummary = [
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
  "Family & Gifts"
];

const cardSummary = [
  {
    id: 1,
    image: totalBudget,
    title: "Total Budgets",
    price: "15,000",
  },
  {
    id: 2,
    image: totalSpent,
    title: "Total Spent",
    price: "12,320",
  },
  {
    id: 3,
    image: remaining,
    title: "Remaining",
    price: "2,680",
  },
  {
    id: 4,
    image: status,
    title: "Status",
    des: "On Track",
  },
];

const CARD_PALETTES = [
  {
    card: "border-sky-200 bg-sky-50/80",
    imageWrap: "bg-sky-100",
    value: "text-sky-700",
  },
  {
    card: "border-rose-200 bg-rose-50/80",
    imageWrap: "bg-rose-100",
    value: "text-rose-700",
  },
  {
    card: "border-amber-200 bg-amber-50/80",
    imageWrap: "bg-amber-100",
    value: "text-amber-700",
  },
  {
    card: "border-emerald-200 bg-emerald-50/80",
    imageWrap: "bg-emerald-100",
    value: "text-emerald-700",
  },
];

const Budgets = () => {
  const [category, setCategory] = useState("");
  const [budgetAmount, setBudgetAmount] = useState("");

  const handleBudgetSubmit = (event) => {
    event.preventDefault();
    
  };

  return (
    <div className="p-4 sm:p-6">
     
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={budgetImg}
            alt="budget"
            className="h-14 w-14 shrink-0 object-contain"
          />
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Budgets</h1>
            <p className="text-sm text-slate-500">
              Set spending limits and track your budget progress
            </p>
          </div>
        </div>

        <button
          type="button"
          className="flex h-9 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 cursor-pointer"
        >
          <CalendarDays size={17} />
          <span>November 2026</span>
          <ChevronDown size={17} />
        </button>
      </div>

      {/* Summary Cards with Distinct Colors */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cardSummary.map((item, index) => {
          const palette = CARD_PALETTES[index % CARD_PALETTES.length];

          return (
            <div
              key={item.id ?? item.title}
              className={`flex w-full items-center gap-3.5 rounded-xl border p-4 shadow-2xs transition hover:shadow-sm ${palette.card}`}
            >
              {item.image && (
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${palette.imageWrap}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    className="h-6 w-6 object-contain"
                  />
                </div>
              )}

              <div className="min-w-0">
                <h2 className="truncate text-sm font-medium text-slate-600">
                  {item.title}
                </h2>
                <span className={`mt-0.5 block text-xl font-bold ${palette.value}`}>
                  {item.price ? `₹${item.price}` : item.des}
                </span>
              </div>
            </div>
          );
        })}
      </div>
   <div className="main grid grid-cols-1 lg:grid-cols-2 sm:grid-cols-1">
    <div className="left flex justify-around bg-white border border-slate-400">
      <div className="top flex  justify-center h-10 w-80 items-center gap-2 ">
        <ChartNoAxesColumnIncreasing size={18} strokeWidth={3}/>
        <h2 className=" font-semibold text-2xl">Budget Overwise</h2>
      </div>
      <div className="top-left flex gap-2 justify-center h-10 w-50  items-center">
        <span className="bg-blue-700 h-3 w-3 rounded-full"></span>
        <span>Spent</span>
         <span className="bg-slate-300 h-3 w-3 rounded-full"></span>
        <span>Budget</span> 
      </div>
    </div>
    <form
        onSubmit={handleBudgetSubmit}
        className="mt-4 flex w-full max-w-md flex-col gap-4 rounded-xl border border-slate-300 bg-white p-5 shadow-2xs"
      >
        <div className="flex items-center gap-2.5">
          <img src={addBudget} alt="Add budget" className="h-7 w-7 shrink-0 object-contain" />
          <h2 className="text-lg font-bold text-slate-900">Set Monthly Budget</h2>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="text-sm font-medium text-slate-700">
            Category <span className="text-rose-500">*</span>
          </label>
          <select
            id="category"
            name="category"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="" disabled>
              Select a category
            </option>
            {budgetSummary.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="amount" className="text-sm font-medium text-slate-700">
            Budget Amount <span className="text-rose-500">*</span>
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            min="1"
            step="any"
            required
            placeholder="Enter amount"
            value={budgetAmount}
            onChange={(e) => setBudgetAmount(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm font-medium text-slate-900 placeholder:font-normal placeholder:text-slate-400 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <button
          type="submit"
          className="mt-1 flex h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          + Set Budget
        </button>
      </form>
   </div>
    </div>
  );
};

export default Budgets;