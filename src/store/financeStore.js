// src/store/financeStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTransactions } from '../utils/mockData';

const calculateTotals = (transactions) => {
  let income = 0, expense = 0;
  transactions.forEach(t => {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  });
  return { income, expense, balance: income - expense };
};

// Generate last 7 days balance trend using actual transaction dates
const generateBalanceTrend = (transactions) => {
  if (!transactions.length) return [];
  
  // Sort by date ascending
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  // Build cumulative balance per date
  let runningBalance = 0;
  const dailyBalance = new Map();
  
  sorted.forEach(t => {
    if (t.type === 'income') runningBalance += t.amount;
    else runningBalance -= t.amount;
    dailyBalance.set(t.date, runningBalance);
  });
  
  // Get last 7 days (including today)
  const result = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    let balance = dailyBalance.get(dateStr);
    // If no transaction on that day, use the previous known balance
    if (balance === undefined) {
      // find closest previous date with balance
      const previousDates = Array.from(dailyBalance.keys()).filter(d => d <= dateStr).sort();
      const lastDate = previousDates[previousDates.length - 1];
      balance = lastDate ? dailyBalance.get(lastDate) : (result.length ? result[result.length-1].balance : 0);
    }
    result.push({ date: dateStr, balance: balance || 0 });
  }
  return result;
};

const getCategorySpending = (transactions) => {
  const spending = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    spending[t.category] = (spending[t.category] || 0) + t.amount;
  });
  return Object.entries(spending).map(([name, value]) => ({ name, value }));
};

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: [],
      isLoading: true,
      role: 'admin',
      activeTab: 'dashboard',
      searchQuery: '',
      typeFilter: 'all',
      notifications: [
        { id: 'n1', message: 'Welcome to FinSpace! 👋', read: false, timestamp: new Date().toISOString() },
        { id: 'n2', message: 'Try adding your first transaction', read: false, timestamp: new Date().toISOString() },
      ],
      
      loadMockData: async () => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1500));
        set({ transactions: initialTransactions, isLoading: false });
        get().addNotification('Dashboard loaded with demo data 📊');
      },
      
      addTransaction: (transaction) => {
        const newTransaction = { ...transaction, id: Date.now().toString() };
        set((state) => ({ transactions: [newTransaction, ...state.transactions] }));
        get().addNotification(`New ${transaction.type}: ₹${transaction.amount.toLocaleString('en-IN')} for ${transaction.category}`);
      },
      
      deleteTransaction: (id) => {
        const deleted = get().transactions.find(t => t.id === id);
        set((state) => ({ transactions: state.transactions.filter(t => t.id !== id) }));
        if (deleted) {
          get().addNotification(`Deleted ${deleted.type}: ₹${deleted.amount.toLocaleString('en-IN')} for ${deleted.category}`);
        }
      },
      
      addNotification: (message) => {
        set((state) => ({
          notifications: [{ id: Date.now().toString(), message, read: false, timestamp: new Date().toISOString() }, ...state.notifications].slice(0, 10)
        }));
      },
      
      markNotificationRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
        }));
      },
      
      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map(n => ({ ...n, read: true }))
        }));
      },
      
      clearNotifications: () => {
        set({ notifications: [] });
      },
      
      setRole: (role) => set({ role }),
      setActiveTab: (tab) => set({ activeTab: tab }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setTypeFilter: (filter) => set({ typeFilter: filter }),
      
      resetDemoData: () => {
        set({ transactions: initialTransactions });
        get().addNotification('Demo data restored 🎉');
      },
      
      getFilteredTransactions: () => {
        const { transactions, searchQuery, typeFilter } = get();
        return transactions.filter(t => {
          const matchesSearch = t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                               t.description.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesType = typeFilter === 'all' || t.type === typeFilter;
          return matchesSearch && matchesType;
        });
      },
      
      getSummary: () => calculateTotals(get().transactions),
      getBalanceTrend: () => generateBalanceTrend(get().transactions),
      getCategorySpending: () => getCategorySpending(get().transactions),
      
      getUnreadCount: () => get().notifications.filter(n => !n.read).length,
    }),
    {
      name: 'finspace-storage',
      partialize: (state) => ({ 
        transactions: state.transactions, 
        role: state.role,
        notifications: state.notifications.slice(0, 20),
      }),
    }
  )
);