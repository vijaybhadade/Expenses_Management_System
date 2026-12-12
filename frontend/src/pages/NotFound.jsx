import {
  Bell,
  ChevronDown,
  ArrowLeft,
  ChevronRight,
  House,
  Wallet,
  Database,
  ArrowLeftRight,
  Goal,
  ChartNoAxesCombined,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import wallet from "../assets/wallet.png";
import shopping from "../assets/shopping.png";
import idea from "../assets/idea.png";

const ALL_PAGES = [
  { id: 1, icon: House, path: "/", title: "Dashboard", icon2: ChevronRight },
  { id: 2, icon: ArrowLeftRight, path: "/transactions", title: "Transactions", icon2: ChevronRight },
  { id: 3, icon: Goal, path: "/budgets", title: "Budgets", icon2: ChevronRight },
  { id: 4, icon: ChartNoAxesCombined, path: "/reports", title: "Reports", icon2: ChevronRight },
  { id: 5, icon: Database, path: "/income", title: "Income", icon2: ChevronRight },
  { id: 6, icon: Wallet, path: "/expenses", title: "Expenses", icon2: ChevronRight },
];

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-slate-50">
      <div className="flex flex-row justify-between items-center py-4 px-6 bg-white border-b border-slate-200">
        <Link to="/" className="flex flex-row items-center gap-3">
          <img src={wallet} alt="expense_Icon" className="h-10 w-10 object-contain" />
          <h1 className="text-2xl font-bold text-slate-700">
            Expense<span className="text-blue-600">Wise</span>
          </h1>
        </Link>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 active:scale-95"
          >
            <Bell size={20} />
          </button>
          <div className="flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 transition hover:bg-slate-100 active:scale-95">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 font-bold text-white">
              V
            </span>
            <span className="font-medium text-slate-700">Vijay</span>
            <ChevronDown size={18} className="text-slate-500" />
          </div>
        </div>
      </div>

      <div className="main flex flex-col lg:flex-row items-center justify-around px-6 py-10 gap-8 max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 max-w-xl justify-center items-start">
          <h1 className="text-8xl sm:text-9xl text-blue-900 font-bold leading-none">404</h1>
          <span className="text-4xl sm:text-5xl text-blue-900 font-bold">Page Not Found</span>
          <p className="text-lg sm:text-xl font-medium text-slate-600 leading-relaxed">
            Oops! The page you are looking for doesn't exist, has been moved, or may have been deleted.
          </p>
          <div className="flex flex-row flex-wrap gap-3 mt-2">
            <Link
              to="/"
              className="flex flex-row gap-2 font-semibold rounded-xl px-4 py-3 justify-center items-center border border-blue-500 bg-blue-600 text-white hover:bg-blue-700 transition-all duration-150 active:scale-95"
            >
              <House size={18} />
              Go to Dashboard
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex flex-row gap-2 font-semibold rounded-xl px-4 py-3 cursor-pointer justify-center items-center border border-blue-500 text-blue-600 bg-white hover:text-white hover:bg-blue-600 transition-all duration-150 active:scale-95"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
          </div>
        </div>

        <img
          src={shopping}
          alt="404 page illustration"
          className="h-72 w-72 sm:h-96 sm:w-96 object-contain"
        />
      </div>

      <div className="px-6 pb-12 max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-4 px-6 py-6 border border-blue-200 w-full bg-blue-50 rounded-2xl">
          <div className="flex flex-row items-center gap-2">
            <img src={idea} alt="idea_png" className="h-7 w-7 object-contain" />
            <h2 className="text-lg font-semibold text-slate-700">You might be interested in:</h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {ALL_PAGES.map(({ id, icon: Icon, icon2: Icon2, path, title }) => (
              <Link
                key={id}
                to={path}
                className="group flex flex-row items-center justify-center gap-2 rounded-xl border bg-white border-blue-500/80 px-4 py-2.5 text-sm font-semibold text-blue-600 transition-all duration-150 hover:bg-blue-600 hover:text-white active:scale-95"
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{title}</span>
                {Icon2 && (
                  <Icon2 className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;