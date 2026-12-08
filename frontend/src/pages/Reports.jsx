import {useState} from "react";
import profit from "../assets/profits.png";
import {
  CalendarDays
} from "lucide-react";
const Reports = () => {
  const [period,setPeriod]=useState();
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
    </div>
  )
}

export default Reports
