// src/components/settings/SettingsView.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Settings, RefreshCw, Bell, Shield, Moon, Sun, Database } from 'lucide-react';
import { useFinanceStore } from '../../store/financeStore';

const SettingsView = () => {
  const { resetDemoData, role, setRole } = useFinanceStore();
  const [isDark, setIsDark] = React.useState(document.documentElement.classList.contains('dark'));
  
  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', newDark ? 'dark' : 'light');
  };
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="glass-card rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/40">
            <Settings size={24} className="text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Preferences</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <div className="flex items-center gap-3">
              {isDark ? <Moon size={20} className="text-gray-700 dark:text-gray-300" /> : <Sun size={20} className="text-yellow-600 dark:text-yellow-400" />}
              <div>
                <p className="font-medium text-gray-800 dark:text-white">Dark Mode</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Toggle light/dark theme</p>
              </div>
            </div>
            <button onClick={toggleTheme} className="px-4 py-2 rounded-lg glass-card text-sm text-gray-700 dark:text-gray-300">
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <div className="flex items-center gap-3">
              <Shield size={20} className="text-gray-700 dark:text-gray-300" />
              <div>
                <p className="font-medium text-gray-800 dark:text-white">Role: {role === 'admin' ? 'Administrator' : 'Viewer'}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{role === 'admin' ? 'Full access (add/delete)' : 'Read-only access'}</p>
              </div>
            </div>
            <button onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')} className="px-4 py-2 rounded-lg glass-card text-sm text-gray-700 dark:text-gray-300">
              Switch to {role === 'admin' ? 'Viewer' : 'Admin'}
            </button>
          </div>
        </div>
      </motion.div>
      
      <motion.div initial={{ y: 20 }} animate={{ y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-6">
          <Database size={24} className="text-purple-600 dark:text-purple-400" />
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Data Management</h2>
        </div>
        <button onClick={resetDemoData} className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card text-orange-700 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/30 transition">
          <RefreshCw size={18} /> Reset to Demo Data
        </button>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">This will restore the default transaction set.</p>
      </motion.div>
    </motion.div>
  );
};

export default SettingsView;