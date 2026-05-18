import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Jan", sales: 40000 },
  { name: "Feb", sales: 50000 },
  { name: "Mar", sales: 80000 },
  { name: "Apr", sales: 60000 },
  { name: "May", sales: 55000 },
  { name: "Jun", sales: 70000 },
  { name: "Jul", sales: 78000 },
  { name: "Aug", sales: 90000 },
];

function SalesBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} barCategoryGap={15}>
        <XAxis
          dataKey="name"
          axisLine={false}
          tick={{ fontSize: 12 }}
          tickMargin={20}
          tickLine={false}
        />
        <YAxis
          domain={[0, 100000]}
          ticks={[0, 20000, 40000, 60000, 80000, 100000]}
          tickFormatter={(value) => (value === 0 ? "0" : `${value / 1000}K`)}
          axisLine={false}
          tick={{ fontSize: 12, textAnchor: "start" }}
          tickMargin={24}
          tickLine={false}
        />
        <CartesianGrid strokeDasharray="2 3" vertical={false} />
        <Bar dataKey="sales" fill="#b1bac4" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default SalesBarChart;
