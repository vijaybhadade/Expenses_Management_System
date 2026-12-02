import {
    BarChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Legend,
    LabelList,
    Bar,
    Tooltip,
} from "recharts";
import { useState } from "react";
import CustomTooltip from "./CustomTooltip";
import CustomLegend from "./CustomLegend";

const DATA = [
    { month: "jan", income: 30000, expense: 12000 },
    { month: "feb", income: 35000, expense: 15000 },
    { month: "march", income: 40000, expense: 18000 },
];

const Demo = () => {
    const [showIncome, setShowIncome] = useState(true);
    const [showExpense, setShowExpense] = useState(true);

    const toggleIncome = () => setShowIncome((prev) => !prev);
    const toggleExpense = () => setShowExpense((prev) => !prev);

    return (
        <div style={{ width: "100%", height: "350px" }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DATA}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Legend
                        content={(legendProps) => (
                            <CustomLegend
                                {...legendProps}
                                showIncome={showIncome}
                                showExpense={showExpense}
                                onToggleIncome={toggleIncome}
                                onToggleExpense={toggleExpense}
                            />
                        )}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                        dataKey="income"
                        fill="#16A34A"
                        hide={!showIncome}
                    >
                        <LabelList
                            dataKey="income"
                            content={(props) => {
                                const { x, y, value } = props;

                                return (
                                    <text
                                        x={x}
                                        y={y - 10}
                                        fill="#16A34A"
                                        textAnchor="middle"
                                        fontSize={12}
                                        fontWeight={700}
                                    >
                                        {`Income: ₹${value.toLocaleString("en-IN")}`}
                                    </text>
                                );
                            }}
                        />
                    </Bar>
                    <Bar
                        dataKey="expense"
                        fill="#EF4444"
                        hide={!showExpense}
                    >
                        <LabelList
                            dataKey="expense"
                            content={(props) => {
                                const { x, y, value } = props;

                                return (
                                    <text
                                        x={x}
                                        y={y - 10}
                                        fill="#EF4444"
                                        textAnchor="middle"
                                        fontSize={12}
                                        fontWeight={700}
                                    >
                                        {`Expense: ₹${value.toLocaleString("en-IN")}`}
                                    </text>
                                );
                            }}
                        />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default Demo;