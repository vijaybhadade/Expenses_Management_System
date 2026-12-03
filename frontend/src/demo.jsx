
import {
    ResponsiveContainer,
    BarChart,
    CartesianGrid,
    Bar,
    LabelList,
    Tooltip,
    Legend,
    XAxis,
    YAxis,
} from "recharts";

const Demo = () => {
    const DATA = [
        { date: "2026-07-12", income: 38000, expense: 28000 },
        { date: "2026-08-12", income: 42000, expense: 30000 },
        { date: "2026-09-12", income: 40000, expense: 31200 },
        { date: "2026-10-12", income: 45000, expense: 32750 },
        { date: "2026-11-12", income: 48000, expense: 35000 },
        { date: "2026-12-12", income: 50000, expense: 36200 },
    ];

    const formatCurrency = (value) => {
        return `₹${(value / 1000).toFixed(0)}k`;
    };

    const formatFullCurrency = (value) => {
        return `₹${value.toLocaleString("en-IN")}`;
    };

    const formatMonth = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            month: "short",
            year: "numeric",
        });

    return (
        <div className="w-full">
            <h3 className="text-2xl font-bold mb-3 mt-3">
                Monthly Income vs Expense
            </h3>

            <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={DATA}
                        barGap={8}
                        margin={{ top: 25, right: 15, left: 10, bottom: 5 }}
                    >
                        <Tooltip
                            cursor={{ fill: "#F3F4F6" }}
                            formatter={(value) => formatFullCurrency(value)}
                        />

                        <CartesianGrid
                            strokeDasharray="4 4"
                            horizontal={true}
                            vertical={false}
                        />

                        <Legend
                            iconType="circle"
                            layout="horizontal"
                            verticalAlign="top"
                            itemStyle={{
                                fontSize: 12,
                                fontWeight: 700,
                            }}
                        />

                        <XAxis
                            dataKey="date"
                            tickFormatter={formatMonth}
                            textAnchor="end"
                        />

                        <YAxis
                            domain={[0, "auto"]}
                            tickFormatter={formatCurrency}
                        />

                        <Bar
                            dataKey="income"
                            fill="#16A34A"
                            radius={[6, 6, 0, 0]}
                        >
                            <LabelList
                                dataKey="income"
                                position="top"
                                fill="#16A34A"
                                fontWeight={700}
                                formatter={formatCurrency}
                            />
                        </Bar>

                        <Bar
                            dataKey="expense"
                            fill="#EF4444"
                            radius={[6, 6, 0, 0]}
                        >
                            <LabelList
                                dataKey="expense"
                                position="top"
                                fill="#EF4444"
                                fontWeight={700}
                                formatter={formatCurrency}
                            />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Demo;
