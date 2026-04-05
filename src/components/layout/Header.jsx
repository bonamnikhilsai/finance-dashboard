// src/components/layout/Header.jsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Bell, User, Shield, Eye, CheckCheck, Trash2, Sparkles } from 'lucide-react';
import { useFinanceStore } from '../../store/financeStore';

const Header = () => {
  const { role, setRole, notifications, markNotificationRead, markAllNotificationsRead, clearNotifications, getUnreadCount } = useFinanceStore();
  const [isDark, setIsDark] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const isDarkMode = localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setIsDark(isDarkMode);
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', newDark ? 'dark' : 'light');
  };

  const toggleRole = () => {
    setRole(role === 'admin' ? 'viewer' : 'admin');
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-72 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 shadow-lg">
      <div className="flex items-center justify-between px-4 sm:px-8 py-3 sm:py-4">
        <div className="hidden lg:block">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2"
          >
            <Sparkles size={18} className="text-purple-500" />
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Welcome back, <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">User</span>
            </h2>
          </motion.div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Track your finances smartly</p>
        </div>
        <div className="lg:hidden">
          <h2 className="text-base font-semibold text-gray-800 dark:text-white">FinSpace</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Premium</p>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Role Badge & Toggle */}
          <motion.button
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleRole}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all shadow-sm ${
              role === 'admin' 
                ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-700' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700'
            }`}
          >
            {role === 'admin' ? <Shield size={14} className="text-purple-600 dark:text-purple-400" /> : <Eye size={14} className="text-gray-600 dark:text-gray-400" />}
            <span className="hidden sm:inline">{role === 'admin' ? 'Admin Mode' : 'Viewer Mode'}</span>
          </motion.button>
          
          {/* Notification Bell */}
          <div className="relative" ref={notificationRef}>
            <motion.button
              whileHover={{ scale: 1.1, y: -1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Bell size={20} className="text-gray-600 dark:text-gray-400" />
              {getUnreadCount() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full shadow-glow"
                />
              )}
            </motion.button>
            
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden"
                >
                  <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
                    <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
                    <div className="flex gap-2">
                      <button onClick={markAllNotificationsRead} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition">
                        <CheckCheck size={14} className="text-gray-600 dark:text-gray-400" />
                      </button>
                      <button onClick={clearNotifications} className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition">
                        <Trash2 size={14} className="text-gray-600 dark:text-gray-400" />
                      </button>
                    </div>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-center text-gray-500 dark:text-gray-400 py-8 text-sm">No notifications</p>
                    ) : (
                      notifications.map((notif) => (
                        <motion.div
                          key={notif.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          onClick={() => markNotificationRead(notif.id)}
                          className={`p-3 border-b border-gray-100 dark:border-gray-700 cursor-pointer transition hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                            !notif.read ? 'bg-purple-50 dark:bg-purple-900/20 border-l-4 border-l-purple-500' : ''
                          }`}
                        >
                          <p className="text-sm text-gray-700 dark:text-gray-300">{notif.message}</p>
                          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                            {new Date(notif.timestamp).toLocaleTimeString()}
                          </p>
                        </motion.div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: isDark ? 15 : -15 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isDark ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-gray-700 dark:text-gray-300" />}
          </motion.button>
          
          {/* Profile */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-gray-700"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-md">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-gray-800 dark:text-white">Alex Kumar</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">alex@finspace.com</p>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;