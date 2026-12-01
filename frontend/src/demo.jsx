
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

const Demo = () => {
  const data = [
    { month: "January", income: 30000, expense: 12000 },
    { month: "February", income: 35000, expense: 15000 },
    { month: "March", income: 32000, expense: 18000 },
  ];

  return (
    <div className="h-64 w-full bg-white mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={8} barCategoryGap={30}>
          <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" horizontal={true} vertical={false} />
          <XAxis
            label={{
              value: "Month",
              position: "insideBottom",
              offset: -5
            }}
            dataKey="month"
            stroke="#64748B"
            tickLine={false}
            tick={{ fontSize: 14, fill: "#0000FF", fontWeight: 500 }}
            textAnchor="end"
            axisLine={true}
          />
          <YAxis
            label={{
              angle: -90,
              position: "insideLeft",
              value: "Amount (₹)"
            }}
            tick={{ fontSize: 14, fill: "#A9A9A9" }}
            tickFormatter={(value) => `₹${value.toLocaleString("en-IN")}`}
            angle={-30}
            domain={[0, 50000]}
            tickCount={6}
            width={80}
          />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="income"
            fill="#16A34A"
            barSize={20}
            radius={[8, 8, 0, 0]}

          />
          <Bar
            dataKey="expense"
            fill="#EF4444"
            barSize={20}
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Demo;