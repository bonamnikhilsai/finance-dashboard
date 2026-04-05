// src/components/dashboard/SummaryCards.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, IndianRupee, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useFinanceStore } from '../../store/financeStore';

const SummaryCards = () => {
  const { getSummary, transactions } = useFinanceStore();
  const { balance, income, expense } = getSummary();
  
  // Calculate percentage change (mock - just for demo)
  const getChange = (current, previous) => {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  };
  
  const cards = [
    { 
      title: 'Total Balance', 
      value: balance, 
      icon: Wallet, 
      gradient: 'from-purple-500 to-indigo-500',
      bgGradient: 'from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20',
      change: getChange(balance, 125000),
      changeType: balance >= 125000 ? 'increase' : 'decrease'
    },
    { 
      title: 'Total Income', 
      value: income, 
      icon: TrendingUp, 
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
      change: getChange(income, 150000),
      changeType: income >= 150000 ? 'increase' : 'decrease'
    },
    { 
      title: 'Total Expenses', 
      value: expense, 
      icon: TrendingDown, 
      gradient: 'from-red-500 to-rose-500',
      bgGradient: 'from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20',
      change: getChange(expense, 45000),
      changeType: expense <= 45000 ? 'decrease' : 'increase'
    },
  ];
  
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };
  
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, idx) => (
        <motion.div
          key={idx}
          variants={item}
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${card.bgGradient} backdrop-blur-sm border border-white/20 dark:border-gray-700/50 shadow-xl group`}
        >
          {/* Animated gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
          
          {/* Decorative circle */}
          <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-r ${card.gradient} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity duration-500`} />
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{card.title}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-1">
                  <IndianRupee size={20} className="text-gray-800 dark:text-white" />
                  {card.value.toLocaleString('en-IN')}
                </p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${card.gradient} shadow-lg`}>
                <card.icon size={20} className="text-white" />
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="mt-4 h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (card.value / (income || 1)) * 100)}%` }}
                transition={{ duration: 1, delay: idx * 0.1 }}
                className={`h-full bg-gradient-to-r ${card.gradient} rounded-full`}
              />
            </div>
            
            {/* Change indicator */}
            <div className="mt-3 flex items-center gap-1">
              {card.changeType === 'increase' ? (
                <ArrowUpRight size={14} className="text-green-500" />
              ) : (
                <ArrowDownRight size={14} className="text-red-500" />
              )}
              <span className={`text-xs font-medium ${card.changeType === 'increase' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {Math.abs(card.change).toFixed(1)}% from last month
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SummaryCards;