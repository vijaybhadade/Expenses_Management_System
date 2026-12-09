import {
    PieChart,
    Pie,
    ResponsiveContainer,
    Cell,
    Tooltip,
    Legend
} from "recharts";

const ExpenseCategoryCharts = () => {
    const expenseData = [
        { category: "Food & Dining", amount: 5000 },
        { category: "Shopping", amount: 3000 },
        { category: "Transportation", amount: 2000 },
        { category: "Groceries", amount: 4000 },
        { category: "Gifts", amount: 4000 },
    ];

    const COLORS = ["#3B82F6", "#F59E0B", "#10B981", "#A78BFA"];

    const totalExpense = expenseData.reduce(
        (total, item) => total + item.amount,
        0
    );


    return (
        <>
            <h1 className="flex justify-center text-3xl text-blue-700 font-bold">
                Expense Category Chart
            </h1>

            <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={expenseData}
                            dataKey="amount"
                            nameKey="category"
                            innerRadius={65}
                            paddingAngle={3}
                            outerRadius={105}
                            label={(entry) =>
                                `${((entry.value / totalExpense) * 100).toFixed(2)}%`
                            }
                        >
                            {
                                expenseData.map((item,index) => (
                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))
                            }
                        </Pie>
                        <Tooltip
                            formatter={(value, name) => {
                                const percentage = ((value / totalExpense) * 100).toFixed(2);

                                return [`₹${value} (${percentage}%)`, name];
                            }}
                        />
                        <Legend layout="verticale" inconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </>
    );
};

export default ExpenseCategoryCharts;