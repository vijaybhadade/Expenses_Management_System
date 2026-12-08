import { RefreshCw, Search, ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import schedule from "../assets/schedule.png";
import wallet from "../assets/wallet (2).png";
import repeat from "../assets/repeat.png";
import done from "../assets/accept.png";

import {useNavigate} from "react-dom";


const summaryCard = [
  {
    imageSrc: schedule,
    alt: "Recurring icon",
    name: "Total Recurring",
    value: 5,
    type: "count",
  },
  {
    imageSrc: wallet,
    alt: "Monthly total icon",
    name: "Monthly Total",
    value: 4850,
    type: "currency",
  },
  {
    imageSrc: repeat,
    alt: "Next due icon",
    name: "Next Due",
    value: "2026-12-15",
    type: "date",
  },
  {
    imageSrc: done,
    alt: "Paid icon",
    name: "This Month Paid",
    value: 5,
    type: "count",
  },
];

const expensesRecords = [
  {
    id: 1,
    category: "Rent",
    price: 15000,
    package: "monthly",
    date: "2026-12-11",
    status: "active",
  },
  {
    id: 2,
    category: "Electricity",
    price: 1800,
    package: "monthly",
    date: "2026-12-14",
    status: "upcoming",
  },
  {
    id: 3,
    category: "Internet",
    price: 799,
    package: "monthly",
    date: "2026-12-18",
    status: "paid",
  },
  {
    id: 4,
    category: "Subscriptions",
    price: 499,
    package: "monthly",
    date: "2026-12-20",
    status: "active",
  },
  {
    id: 5,
    category: "Insurance",
    price: 2500,
    package: "quarterly",
    date: "2026-12-25",
    status: "overdue",
  },
];

const formatValue = (item) => {
  if (item.type === "date") {
    return new Date(item.value).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
  if (item.type === "currency") {
    return `₹${Number(item.value ?? 0).toLocaleString("en-IN")}`;
  }
  return item.value ?? 0;
};

const Recurring = ({ onFilterChange }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [period, setPeriod] = useState("this-month");

  const updateFilters = (next) => {
    const updated = { search, category, status, period, ...next };
    setSearch(updated.search);
    setCategory(updated.category);
    setStatus(updated.status);
    setPeriod(updated.period);
    onFilterChange?.(updated);
  };

  const filteredRecords = useMemo(() => {
    return expensesRecords.filter((item) => {
      const matchesSearch =
        !search.trim() ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.package.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        item.category.toLowerCase().includes(category.toLowerCase());

      const matchesStatus =
        status === "all" ||
        item.status.toLowerCase() === status.toLowerCase();

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, category, status]);

  const getStatusBadge = (itemStatus) => {
    const normalized = String(itemStatus || "").toLowerCase();
    if (normalized === "paid" || normalized === "active") {
      return "bg-emerald-100 text-emerald-700";
    }
    if (normalized === "overdue") {
      return "bg-rose-100 text-rose-700";
    }
    return "bg-amber-100 text-amber-700";
  };

  const navigate=useNavigate();

  return (
    <div className="min-h-screen w-full bg-white border border-slate-300 shadow-sm rounded-xl p-4 sm:p-6">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-blue-100 p-3 flex items-center justify-center">
            <RefreshCw className="w-7 h-7 text-blue-600" />
          </span>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Recurring Expense
            </h1>
            <p className="text-sm text-slate-500">
              Manage your recurring subscriptions and bills
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={()=>navigate("../components/RecurringForm.jsx")}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg px-4 py-2.5 flex items-center gap-1 whitespace-nowrap cursor-pointer transition active:scale-95"
        >
          <span>+</span>
          <span>Add Recurring Expense</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCard.map((item) => (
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
              <span className="text-sm text-slate-500 truncate">
                {item.name}
              </span>
              <span className="font-bold text-2xl text-slate-900">
                {formatValue(item)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="w-full border border-slate-300 shadow-sm rounded-xl px-3 py-2 flex items-center gap-2 bg-white focus-within:border-blue-500">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            placeholder="Search recurring expenses..."
            aria-label="Search recurring expenses"
            className="w-full min-w-0 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
        </div>

        <div className="relative w-full">
          <select
            value={category}
            onChange={(e) => updateFilters({ category: e.target.value })}
            aria-label="Filter by category"
            className="w-full appearance-none border border-slate-300 shadow-sm rounded-xl pl-3.5 pr-9 py-2 text-sm text-slate-700 bg-white cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="subscriptions">Subscriptions</option>
            <option value="electricity">Utilities</option>
            <option value="rent">Rent & Housing</option>
            <option value="insurance">Insurance</option>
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
            <option value="paid">Paid</option>
            <option value="upcoming">Upcoming</option>
            <option value="overdue">Overdue</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="relative w-full">
          <select
            value={period}
            onChange={(e) => updateFilters({ period: e.target.value })}
            aria-label="Filter by period"
            className="w-full appearance-none border border-slate-300 shadow-sm rounded-xl pl-3.5 pr-9 py-2 text-sm text-slate-700 bg-white cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="this-month">This Month</option>
            <option value="next-30-days">Next 30 Days</option>
            <option value="all-time">All Time</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 items-start">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-900 mb-3">
            Recurring Expenses
          </h2>
          <div className="w-full border border-slate-300 shadow-sm rounded-xl px-4 py-2 flex flex-col items-stretch bg-white divide-y divide-slate-200 overflow-x-auto">
            {filteredRecords.length === 0 ? (
              <div className="py-6 text-center text-sm text-slate-500">
                No recurring expenses found.
              </div>
            ) : (
              filteredRecords.map((item) => (
                <div
                  key={item.id}
                  className="min-w-540px flex flex-row items-center justify-between gap-4 py-3 text-sm text-slate-700"
                >
                  <span className="w-32 font-medium text-slate-900 truncate">
                    {item.category}
                  </span>
                  <span className="w-24 font-semibold text-slate-900">
                    ₹{Number(item.price ?? 0).toLocaleString("en-IN")}
                  </span>
                  <span className="flex-1 text-slate-600 capitalize truncate">
                    {item.package}
                  </span>
                  <span className="w-28 text-slate-500">
                    {item.date
                      ? new Date(item.date).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : "-"}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize shrink-0 ${getStatusBadge(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:mt-10">
          <div className="w-full border border-slate-300 bg-white shadow-sm rounded-xl overflow-hidden">
            <div className="bg-slate-100 px-4 py-3 flex items-center gap-3 border-b border-slate-200">
              <img
                src={schedule}
                alt="Upcoming dues"
                className="w-6 h-6 object-contain"
              />
              <h2 className="font-bold text-lg text-slate-900">Upcoming Dues</h2>
            </div>
            <div className="p-4 flex flex-col divide-y divide-slate-200 text-sm">
              <div className="flex justify-between py-2.5 first:pt-0">
                <span className="text-slate-700">Rent</span>
                <span className="font-semibold text-slate-900">₹15,000</span>
              </div>
              <div className="flex justify-between py-2.5">
                <span className="text-slate-700">Electricity</span>
                <span className="font-semibold text-slate-900">₹18,000</span>
              </div>
              <div className="flex justify-between py-2.5 last:pb-0">
                <span className="text-slate-700">Internet</span>
                <span className="font-semibold text-slate-900">₹799</span>
              </div>
            </div>
          </div>

          <div className="w-full p-4 border border-blue-200 bg-blue-50 rounded-xl">
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Stay on track
            </h2>
            <p className="text-sm text-slate-600">
              Recurring expenses help you plan better and avoid late payment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recurring;