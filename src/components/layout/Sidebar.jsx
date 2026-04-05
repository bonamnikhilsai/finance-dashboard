// src/components/layout/Sidebar.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Receipt, TrendingUp, Settings, Sparkles, ChevronRight } from 'lucide-react';
import { useFinanceStore } from '../../store/financeStore';

const Sidebar = () => {
  const { activeTab, setActiveTab } = useFinanceStore();
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <motion.aside 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-0 top-0 h-full w-72 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 shadow-2xl z-30"
    >
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-2"
          >
            <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg animate-pulse-slow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
              FinSpace
            </h1>
          </motion.div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Premium Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 8 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-700 dark:text-purple-300 border border-purple-500/30 shadow-md' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} strokeWidth={1.8} className={isActive ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500 dark:text-gray-400'} />
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="w-5 h-5 flex items-center justify-center"
                  >
                    <ChevronRight size={16} className="text-purple-500" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </nav>
        
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="p-4 border-t border-gray-200 dark:border-gray-800"
        >
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl p-3 text-center border border-purple-200 dark:border-purple-800/30 shadow-inner">
            <p className="text-xs text-gray-600 dark:text-gray-400">Premium Plan</p>
            <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 mt-1">v2.0 — Pro Features</p>
          </div>
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;