import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from "recharts";
import { useMemo } from "react";
import { useFinanceStore } from "../../store/financeStore";

const COLORS = ["#8b5cf6", "#ef4444", "#f59e0b", "#10b981", "#3b82f6"];

const formatCurrency = (value) =>
  `₹${(value || 0).toLocaleString("en-IN")}`;

const RADIAN = Math.PI / 180;

// ✅ Clean label (no overlap)
const renderCustomizedLabel = ({
  cx, cy, midAngle, outerRadius, percent, name
}) => {
  if (percent < 0.05) return null;

  const radius = outerRadius + 25;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="currentColor"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="text-xs"
    >
      {`${name} (${(percent * 100).toFixed(0)}%)`}
    </text>
  );
};

export default function Charts() {
  const { transactions = [] } = useFinanceStore();

  // ✅ Balance trend (last 7 days)
  const balanceData = useMemo(() => {
    const map = {};
    let balance = 0;

    transactions.forEach(t => {
      const date = new Date(t.date).toISOString().split("T")[0];
      balance += t.type === "income" ? t.amount : -t.amount;
      map[date] = balance;
    });

    const result = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);

      const key = d.toISOString().split("T")[0];

      result.push({
        date: key.slice(5),
        balance: map[key] ?? balance
      });
    }

    return result;
  }, [transactions]);

  // ✅ Category spending (with grouping)
  const categoryData = useMemo(() => {
    const map = {};
    let total = 0;

    transactions.forEach(t => {
      if (t.type === "expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
        total += t.amount;
      }
    });

    let other = 0;

    const data = Object.keys(map).map(k => {
      const percent = (map[k] / total) * 100;

      if (percent < 5) {
        other += map[k];
        return null;
      }

      return { name: k, value: map[k] };
    }).filter(Boolean);

    if (other > 0) data.push({ name: "Others", value: other });

    return data;
  }, [transactions]);

  return (
    <div className="grid lg:grid-cols-2 gap-6">

      {/* Balance Chart */}
      <div className="glass-card p-4">
        <h2 className="text-lg font-semibold mb-4">
          Balance Trend (Last 7 Days)
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={balanceData}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <XAxis dataKey="date" />
            <YAxis tickFormatter={formatCurrency} />
            <Tooltip formatter={(v) => formatCurrency(v)} />

            <Area
              type="monotone"
              dataKey="balance"
              stroke="#8b5cf6"
              fill="url(#balanceGradient)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Donut Chart */}
      <div className="glass-card p-4">
        <h2 className="text-lg font-semibold mb-4">
          Spending by Category
        </h2>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Tooltip formatter={(v) => formatCurrency(v)} />

            <Pie
              data={categoryData}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              label={renderCustomizedLabel}
              labelLine
            >
              {categoryData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}