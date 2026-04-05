// src/components/layout/BottomNav.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Receipt, TrendingUp, Settings } from 'lucide-react';
import { useFinanceStore } from '../../store/financeStore';

const BottomNav = () => {
  const { activeTab, setActiveTab } = useFinanceStore();

  const menuItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
    >
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-t-2xl shadow-2xl border-t border-white/20 dark:border-gray-700/50">
        <div className="flex items-center justify-around px-4 py-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.9 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'text-purple-600 dark:text-purple-400'
                    : 'text-gray-500 dark:text-gray-400 hover:text-purple-500 dark:hover:text-purple-400'
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2 : 1.8} />
                <span className="text-[11px] font-medium">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="bottomIndicator"
                    className="absolute -top-1 w-8 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default BottomNav;