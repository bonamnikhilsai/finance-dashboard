import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
  LineChart, Line
} from 'recharts';
import { useFinanceStore } from '../../store/financeStore';
import {
  TrendingUp, TrendingDown, Wallet, PieChart as PieIcon,
  Calendar, ArrowUp, ArrowDown, DollarSign
} from 'lucide-react';

const AnalyticsView = () => {
  const { transactions } = useFinanceStore();

  // --- Data Processing ---
  
  // Monthly income vs expense (last 6 months)
  const monthlyData = useMemo(() => {
    const months = {};
    const today = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      months[key] = { month: d.toLocaleString('default', { month: 'short' }), income: 0, expense: 0, year: d.getFullYear() };
    }
    transactions.forEach(t => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (months[key]) {
        if (t.type === 'income') months[key].income += Number(t.amount);
        else months[key].expense += Number(t.amount);
      }
    });
    return Object.values(months);
  }, [transactions]);

  // Expense trend last 30 days
  const expenseTrend = useMemo(() => {
    const last30Days = [];
    const today = new Date();
    
    // Generate the last 30 days safely in local time
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      last30Days.push({ date: dateStr, amount: 0 });
    }

    transactions.filter(t => t.type === 'expense').forEach(t => {
      // Safely parse the transaction date to match the YYYY-MM-DD format
      const tDate = new Date(t.date);
      const tDateStr = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}-${String(tDate.getDate()).padStart(2, '0')}`;
      
      const dayData = last30Days.find(d => d.date === tDateStr);
      if (dayData) dayData.amount += Number(t.amount);
    });
    
    return last30Days;
  }, [transactions]);

  // Top 5 spending categories
  const topCategories = useMemo(() => {
    const cats = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      cats[t.category] = (cats[t.category] || 0) + Number(t.amount);
    });
    return Object.entries(cats)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [transactions]);

  // Savings rate (current month)
  const savingsRate = useMemo(() => {
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    let income = 0, expense = 0;
    
    transactions.forEach(t => {
      const tDate = new Date(t.date);
      const tMonth = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;
      
      if (tMonth === currentMonth) {
        if (t.type === 'income') income += Number(t.amount);
        else expense += Number(t.amount);
      }
    });
    
    const savings = income - expense;
    const rate = income > 0 ? (savings / income) * 100 : 0;
    return { rate: Math.max(0, rate), savings, income };
  }, [transactions]);

  // Total numbers
  const totals = useMemo(() => {
    let totalInc = 0, totalExp = 0;
    transactions.forEach(t => {
      if (t.type === 'income') totalInc += Number(t.amount);
      else totalExp += Number(t.amount);
    });
    return { income: totalInc, expense: totalExp, balance: totalInc - totalExp };
  }, [transactions]);

  const COLORS = ['#8b5cf6', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

  // Custom tooltip style
  const CustomTooltip = ({ active, payload, label, valuePrefix = '₹' }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-3 border border-gray-200 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-800 dark:text-white">{label}</p>
          {payload.map((p, idx) => (
            <p key={idx} className="text-sm" style={{ color: p.color }}>
              {p.name}: {valuePrefix}{p.value.toLocaleString('en-IN')}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Income</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">₹{totals.income.toLocaleString('en-IN')}</p>
            </div>
            <div className="p-2 rounded-xl bg-green-100 dark:bg-green-900/30">
              <TrendingUp size={20} className="text-green-600 dark:text-green-400" />
            </div>
          </div>
        </motion.div>
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">₹{totals.expense.toLocaleString('en-IN')}</p>
            </div>
            <div className="p-2 rounded-xl bg-red-100 dark:bg-red-900/30">
              <TrendingDown size={20} className="text-red-600 dark:text-red-400" />
            </div>
          </div>
        </motion.div>
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Net Balance</p>
              <p className={`text-2xl font-bold ${totals.balance >= 0 ? 'text-purple-600 dark:text-purple-400' : 'text-red-600'}`}>
                ₹{totals.balance.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/30">
              <Wallet size={20} className="text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </motion.div>
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Savings Rate</p>
              <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{savingsRate.rate.toFixed(1)}%</p>
              <p className="text-xs text-gray-400">This month</p>
            </div>
            <div className="p-2 rounded-xl bg-cyan-100 dark:bg-cyan-900/30">
              <DollarSign size={20} className="text-cyan-600 dark:text-cyan-400" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Income vs Expense */}
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={20} className="text-purple-600 dark:text-purple-400" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Monthly Income vs Expenses</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fill: 'currentColor' }} />
              <YAxis stroke="#64748b" tickFormatter={(v) => `₹${v/1000}k`} tick={{ fill: 'currentColor' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" fill="#10b981" radius={[8,8,0,0]} name="Income" />
              <Bar dataKey="expense" fill="#ef4444" radius={[8,8,0,0]} name="Expense" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Top Spending Categories (Horizontal Bar) */}
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <PieIcon size={20} className="text-purple-600 dark:text-purple-400" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Top Spending Categories</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topCategories} layout="vertical" margin={{ left: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} />
              <XAxis type="number" tickFormatter={(v) => `₹${v/1000}k`} stroke="#64748b" tick={{ fill: 'currentColor' }} />
              <YAxis type="category" dataKey="name" stroke="#64748b" tick={{ fill: 'currentColor' }} width={80} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#8b5cf6" radius={[0, 8, 8, 0]}>
                {topCategories.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Expense Trend (Last 30 Days) */}
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown size={20} className="text-purple-600 dark:text-purple-400" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Daily Expenses (Last 30 Days)</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={expenseTrend}>
              <defs>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.2} />
              <XAxis dataKey="date" stroke="#64748b" tick={{ fill: 'currentColor' }} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="#64748b" tickFormatter={(v) => `₹${v}`} tick={{ fill: 'currentColor' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="amount" stroke="#ef4444" strokeWidth={2} fill="url(#colorExpense)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Savings Rate Gauge - Replaced RadialBar with a more reliable semi-circle PieChart */}
        <motion.div variants={item} className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={20} className="text-purple-600 dark:text-purple-400" />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Monthly Savings Rate</h3>
          </div>
          
          <div className="relative h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Savings', value: savingsRate.rate },
                    { name: 'Spent', value: 100 - savingsRate.rate }
                  ]}
                  cx="50%"
                  cy="100%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius="75%"
                  outerRadius="100%"
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill="#8b5cf6" />
                  <Cell fill="#f3f4f6" className="dark:fill-gray-700" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            {/* Absolute positioning centers the text beautifully inside the gauge */}
            <div className="absolute bottom-0 left-0 w-full text-center pb-2 pointer-events-none">
              <span className="text-4xl font-bold text-gray-800 dark:text-white">
                {savingsRate.rate.toFixed(0)}%
              </span>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Savings Rate
              </p>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              You saved ₹{savingsRate.savings.toLocaleString('en-IN')} this month
            </p>
          </div>
        </motion.div>
      </div>

      {/* Insights Section */}
      <motion.div variants={item} className="glass-card rounded-2xl p-5">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Financial Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
            <p className="text-sm text-gray-600 dark:text-gray-300">Highest Spending Day</p>
            <p className="text-xl font-bold text-purple-700 dark:text-purple-300">
              {(() => {
                const daily = {};
                transactions.filter(t => t.type === 'expense').forEach(t => {
                  daily[t.date] = (daily[t.date] || 0) + Number(t.amount);
                });
                const max = Object.entries(daily).sort((a,b) => b[1] - a[1])[0];
                return max ? `${max[0]} (₹${max[1].toLocaleString('en-IN')})` : 'N/A';
              })()}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
            <p className="text-sm text-gray-600 dark:text-gray-300">Best Income Month</p>
            <p className="text-xl font-bold text-green-700 dark:text-green-300">
              {(() => {
                const monthlyInc = {};
                transactions.filter(t => t.type === 'income').forEach(t => {
                  const tDate = new Date(t.date);
                  const m = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;
                  monthlyInc[m] = (monthlyInc[m] || 0) + Number(t.amount);
                });
                const best = Object.entries(monthlyInc).sort((a,b) => b[1] - a[1])[0];
                return best ? `${best[0]} (₹${best[1].toLocaleString('en-IN')})` : 'N/A';
              })()}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20">
            <p className="text-sm text-gray-600 dark:text-gray-300">Average Expense per Day</p>
            <p className="text-xl font-bold text-cyan-700 dark:text-cyan-300">
              {(() => {
                const days = new Set(transactions.filter(t => t.type === 'expense').map(t => t.date)).size;
                const total = transactions.filter(t => t.type === 'expense').reduce((s,t) => s + Number(t.amount), 0);
                const avg = days ? total / days : 0;
                return `₹${avg.toFixed(0).toLocaleString('en-IN')}`;
              })()}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AnalyticsView;