import { useEffect, useMemo, useState } from "react";
import {
    CalendarDays,
    ChevronDown,
    BellRing,
    Wallet,
    MoveDown,
    MoveUp,
    PiggyBank,
} from "lucide-react";

import axiosInstance from "../api/axiosIntance";
import IncomeExpenseChart from "../components/charts/IncomeExpenseChart";
import ExpenseBreakdownChart from "../components/charts/ExpenseBreakDown";

const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
    })}`;

const getArrayFromResponse = (responseData) => {
    // Supports common API response shapes:
    // { data: [...] }, { incomes: [...] }, { result: [...] }, or [...]
    if (Array.isArray(responseData)) return responseData;
    if (Array.isArray(responseData?.data)) return responseData.data;
    if (Array.isArray(responseData?.incomes)) return responseData.incomes;
    if (Array.isArray(responseData?.result)) return responseData.result;
    if (Array.isArray(responseData?.result?.incomes)) {
        return responseData.result.incomes;
    }
    return [];
};

const DashBord = () => {
    const [dashboardData, setDashboardData] = useState(null);
    const [incomes, setIncomes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                setError("");

                const [dashboardResponse, incomeResponse] = await Promise.all([
                    axiosInstance.get("/dashboard"),
                    axiosInstance.get("/income"),
                ]);

                // Based on the dashboard response previously tested:
                // { success: true, result: { stats: ..., categoryStats: ... } }
                const dashboardResult =
                    dashboardResponse.data?.result ??
                    dashboardResponse.data?.data ??
                    dashboardResponse.data;

                setDashboardData(dashboardResult);
                setIncomes(getArrayFromResponse(incomeResponse.data));
            } catch (err) {
                console.error("Dashboard loading error:", err);
                setError(
                    err.response?.data?.message ||
                    "Unable to load dashboard information. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const totalExpense = Number(
        dashboardData?.stats?.totalSpend ??
        dashboardData?.stats?.totalExpense ??
        0
    );

    const totalExpenseRecords = Number(
        dashboardData?.stats?.totalExpenses ?? 0
    );

    const totalIncome = useMemo(
        () =>
            incomes.reduce(
                (total, income) => total + Number(income.amount || 0),
                0
            ),
        [incomes]
    );

    const totalBalance = totalIncome - totalExpense;
    const savingsRate =
        totalIncome > 0
            ? Math.max(0, (totalBalance / totalIncome) * 100)
            : 0;

    const summaryCards = [
        {
            title: "Total Balance",
            amount: formatCurrency(totalBalance),
            icon: Wallet,
            color: "blue",
        },
        {
            title: "Total Income",
            amount: formatCurrency(totalIncome),
            icon: MoveUp,
            color: "green",
        },
        {
            title: "Total Expense",
            amount: formatCurrency(totalExpense),
            icon: MoveDown,
            color: "red",
        },
        {
            title: "Savings Rate",
            amount: `${savingsRate.toFixed(1)}%`,
            icon: PiggyBank,
            color: "green",
        },
    ];

    const iconColors = {
        blue: "text-blue-600",
        green: "text-green-600",
        red: "text-red-600",
    };

    const iconBackgrounds = {
        blue: "bg-blue-100",
        green: "bg-green-100",
        red: "bg-red-100",
    };

    return (
        <div>
            <nav className="top flex justify-between">
                <div className="left flex flex-col">
                    <span className="truncate text-4xl font-bold">
                        Dashboard
                    </span>
                    <span className="text-sm text-slate-400">
                        Here's your financial overview.
                    </span>
                </div>

                <div className="right flex items-center justify-center gap-6">
                    <div className="flex h-7 cursor-pointer items-center gap-2 rounded-sm border-2 border-gray-400">
                        <CalendarDays size={20} />
                        <span>Dashboard overview</span>
                        <ChevronDown size={20} />
                    </div>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                        <BellRing size={20} />
                    </div>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-400">
                        S
                    </div>
                </div>
            </nav>

            {error && (
                <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {loading ? (
                <p className="mt-6 text-slate-500">
                    Loading dashboard...
                </p>
            ) : (
                <>
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {summaryCards.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="flex min-h-36 gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                                >
                                    <div
                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${iconBackgrounds[item.color]} ${iconColors[item.color]}`}
                                    >
                                        <Icon size={20} />
                                    </div>

                                    <div className="flex min-w-0 flex-col gap-2">
                                        <span className="font-medium text-slate-600">
                                            {item.title}
                                        </span>
                                        <span className="wrap-break-word text-2xl font-bold text-slate-900">
                                            {item.amount}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <p className="mt-4 text-sm text-slate-500">
                        Total expense records: {totalExpenseRecords}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
                        <IncomeExpenseChart />
                        <ExpenseBreakdownChart />
                    </div>
                </>
            )}
        </div>
    );
};

export default DashBord;
