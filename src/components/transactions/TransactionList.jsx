// src/components/transactions/TransactionList.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Download, Plus, Trash2, X, Calendar, Tag, DollarSign } from 'lucide-react';
import { useFinanceStore } from '../../store/financeStore';
import { mockCategories } from '../../utils/mockData';

const TransactionList = () => {
  const { role, searchQuery, typeFilter, setSearchQuery, setTypeFilter, getFilteredTransactions, deleteTransaction, addTransaction } = useFinanceStore();
  const [showModal, setShowModal] = useState(false);
  const [newTx, setNewTx] = useState({ description: '', category: 'Food', amount: '', type: 'expense', date: new Date().toISOString().split('T')[0] });
  
  const filtered = getFilteredTransactions();
  
  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (₹)'];
    const rows = filtered.map(t => [t.date, t.description, t.category, t.type, t.amount]);
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  
  const handleAdd = () => {
    if (!newTx.description || !newTx.amount) return;
    addTransaction({
      ...newTx,
      amount: parseFloat(newTx.amount),
      id: Date.now().toString(),
    });
    setShowModal(false);
    setNewTx({ description: '', category: 'Food', amount: '', type: 'expense', date: new Date().toISOString().split('T')[0] });
  };
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex gap-3 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search by category or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 cursor-pointer"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={exportToCSV}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/50 dark:bg-gray-800/50 border border-purple-500/50 text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-all duration-200 shadow-sm"
          >
            <Download size={18} /> Export CSV
          </motion.button>
          {role === 'admin' && (
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Plus size={18} /> Add Transaction
            </motion.button>
          )}
        </div>
      </div>
      
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/30">
              <tr className="text-left text-sm text-gray-600 dark:text-gray-400">
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Description</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold">Type</th>
                <th className="p-4 text-right font-semibold">Amount</th>
                {role === 'admin' && <th className="p-4 text-center font-semibold">Action</th>}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((tx, idx) => (
                  <motion.tr
                    key={tx.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: idx * 0.02 }}
                    className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-100/50 dark:hover:bg-gray-700/30 transition-all duration-150 group"
                  >
                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">{tx.date}</td>
                    <td className="p-4 font-medium text-gray-800 dark:text-white">{tx.description}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 text-xs rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                        {tx.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        tx.type === 'income' 
                          ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300' 
                          : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`p-4 text-right font-semibold ${tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      ₹{tx.amount.toLocaleString('en-IN')}
                    </td>
                    {role === 'admin' && (
                      <td className="p-4 text-center">
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => deleteTransaction(tx.id)} 
                          className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={16} className="text-red-500 dark:text-red-400" />
                        </motion.button>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">No transactions found</div>
          )}
        </div>
      </div>
      
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl border border-gray-200 dark:border-gray-700"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Add Transaction</h3>
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowModal(false)} 
                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                >
                  <X size={20} className="text-gray-500 dark:text-gray-400" />
                </motion.button>
              </div>
              <div className="space-y-4">
                <div className="relative">
                  <Tag size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Description" 
                    value={newTx.description} 
                    onChange={(e) => setNewTx({...newTx, description: e.target.value})} 
                    className="w-full pl-10 p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 dark:text-white" 
                  />
                </div>
                <select 
                  value={newTx.category} 
                  onChange={(e) => setNewTx({...newTx, category: e.target.value})} 
                  className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 cursor-pointer"
                >
                  {mockCategories.map(cat => <option key={cat}>{cat}</option>)}
                </select>
                <div className="relative">
                  <DollarSign size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="number" 
                    placeholder="Amount (₹)" 
                    value={newTx.amount} 
                    onChange={(e) => setNewTx({...newTx, amount: e.target.value})} 
                    className="w-full pl-10 p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50" 
                  />
                </div>
                <select 
                  value={newTx.type} 
                  onChange={(e) => setNewTx({...newTx, type: e.target.value})} 
                  className="w-full p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 cursor-pointer"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="date" 
                    value={newTx.date} 
                    onChange={(e) => setNewTx({...newTx, date: e.target.value})} 
                    className="w-full pl-10 p-3 rounded-xl bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50" 
                  />
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }} 
                  onClick={handleAdd} 
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Add Transaction
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default TransactionList;