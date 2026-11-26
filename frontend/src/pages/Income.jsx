import { BellRing, Wallet, CalendarDays, ChevronDown, ArrowUp } from "lucide-react";

const Income = () => {
  return (
    <div className="min-h-full">
      <div className=" flex justify-between">
        <input
          type="text"
          placeholder="Search..."
          className="h-10 w-130 bg-white rounded-lg border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
        <BellRing size={20} className="hover:cursor-pointer" />
      </div>
      <div className="main min-h-full bg-white mt-3">
        <div className="flex flex-wrap items-center justify-between gap-4 px-4">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
              <Wallet size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-bold leading-tight text-slate-900">
                Income
              </h2>
              <p className="text-sm text-slate-500">
                Track and manage your income sources
              </p>
            </div>
          </div>
          <button
            type="button"
            className="flex h-10 items-center justify-center gap-2 rounded-2xl border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-100 cursor-pointer"
          >
            <CalendarDays size={18} />
            <span>This month</span>
            <ChevronDown size={18} />
          </button>
        </div>
      </div>

      <div className="main-secound flex flex-row gap-2 mt-3">
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Wallet size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-600">
              Total income
            </p>
            <p className="text-2xl font-bold text-slate-900">
              $60,000
            </p>
            <p className="flex items-center gap-1 text-sm font-medium text-emerald-700">
              <ArrowUp size={15} />
              <span>12%</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Wallet size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-600">
              Total income
            </p>
            <p className="text-2xl font-bold text-slate-900">
              $60,000
            </p>
            <p className="flex items-center gap-1 text-sm font-medium text-emerald-700">
              <ArrowUp size={15} />
              <span>12%</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Wallet size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-600">
              Total income
            </p>
            <p className="text-2xl font-bold text-slate-900">
              $60,000
            </p>
            <p className="flex items-center gap-1 text-sm font-medium text-emerald-700">
              <ArrowUp size={15} />
              <span>12%</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-3 w-90">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
            <Wallet size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-600">
              Total income
            </p>
            <p className="text-2xl font-bold text-slate-900">
              $60,000
            </p>
            <p className="flex items-center gap-1 text-sm font-medium text-emerald-700">
              <ArrowUp size={15} />
              <span>12%</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Income
