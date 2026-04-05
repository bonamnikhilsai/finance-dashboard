import { useFinanceStore } from '../../store/financeStore';
import { Lightbulb, AlertCircle } from 'lucide-react';

export default function Insights() {
  const transactions = useFinanceStore(state => state.transactions);
  
  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const expensesData = transactions.filter(t => t.type === 'expense');
  const expensesTotal = expensesData.reduce((acc, t) => acc + t.amount, 0);

  const expenseByCategory = expensesData.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});
  
  const highestCategory = Object.keys(expenseByCategory).length > 0 
    ? Object.keys(expenseByCategory).reduce((a, b) => expenseByCategory[a] > expenseByCategory[b] ? a : b)
    : 'None';

  const savingsRate = income > 0 
    ? (((income - expensesTotal) / income) * 100).toFixed(1) 
    : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-xl shadow-sm border border-blue-100 dark:border-gray-700 flex items-start gap-4 transition-colors duration-300">
        <div className="p-3 bg-blue-500 dark:bg-blue-600 rounded-full text-white shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Top Expense Category</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Your highest spending is currently on <span className="font-bold text-blue-700 dark:text-blue-400">{highestCategory}</span> 
            {highestCategory !== 'None' && ` ($${expenseByCategory[highestCategory]})`}.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-xl shadow-sm border border-green-100 dark:border-gray-700 flex items-start gap-4 transition-colors duration-300">
        <div className="p-3 bg-green-500 dark:bg-green-600 rounded-full text-white shrink-0">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Financial Health</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            You are saving <span className="font-bold text-green-700 dark:text-green-400">{savingsRate}%</span> of your income.
          </p>
        </div>
      </div>
    </div>
  );
}