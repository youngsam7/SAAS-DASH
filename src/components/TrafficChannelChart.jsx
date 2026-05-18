import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  {
    name: "Direct",
    value: 40,
    color: "#111827",
  },
  {
    name: "Referal",
    value: 35,
    color: "#cfcfea",
  },
  {
    name: "Organic",
    value: 25,
    color: "#e7e7f4",
  },
];

const TrafficChart = () => {
  return (
    <div className="relative w-full">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            cx={"50%"}
            cy={"50%"}
            innerRadius={75}
            outerRadius={115}
            paddingAngle={0}
            stroke="none"
          >
           {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Top right label */}
      <div className="absolute top-10 right-3 flex items-center gap-4">
        <svg width="28" height="18">
          <path
            d="M2 16 Q2 2 18 2 H28"
            stroke="#6b7280"
            strokeWidth="2.5"
            fill="transparent"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-sm text-grey-300 font-bold">40%</span>
      </div>
      {/* 35% label */}
      <div className="absolute bottom-10 right-3 flex items-center gap-4">
        <svg width="28" height="18">
          <path
            d="M28 16 Q28 2 12 2 H2"
            stroke="#6b7280"
            strokeWidth="2.5"
            fill="transparent"
            strokeLinecap="round"
          />
        </svg>
        <span className="text-sm text-grey-300 font-bold">35%</span>
      </div>
      {/* 25% label */}
      <div className="absolute bottom-10 left-3 flex items-center gap-4">
        <span className="text-sm text-grey-300 font-bold">25%</span>
        <svg width="28" height="18">
          <path
            d="M2 16 Q2 2 18 2 H28"
            stroke="#6b7280"
            strokeWidth="2.5"
            fill="transparent"
            strokeLinecap="round"
          />
        </svg>
        
      </div>
    </div>
  );
};

export default TrafficChart;
