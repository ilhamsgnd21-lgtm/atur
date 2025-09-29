import React from 'react';
import { TrendingUp, TrendingDown, PiggyBank, Target, Calendar } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const Dashboard: React.FC = () => {
  const { 
    transactions, 
    savings, 
    targets, 
    getTotalIncome, 
    getTotalExpense, 
    getTotalSavings 
  } = useData();

  const totalIncome = getTotalIncome();
  const totalExpense = getTotalExpense();
  const totalSavings = getTotalSavings();
  const balance = totalIncome - totalExpense;

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Ringkasan keuangan Anda hari ini</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between min-h-[80px]">
            <div className="flex-1 min-w-0 pr-4">
              <p className="text-blue-100 text-sm font-medium">Total Pemasukan</p>
              <p className="text-xl sm:text-2xl font-bold break-words leading-tight">{formatCurrency(totalIncome)}</p>
            </div>
            <div className="bg-blue-400 bg-opacity-30 p-3 rounded-lg flex-shrink-0">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between min-h-[80px]">
            <div className="flex-1 min-w-0 pr-4">
              <p className="text-red-100 text-sm font-medium">Total Pengeluaran</p>
              <p className="text-xl sm:text-2xl font-bold break-words leading-tight">{formatCurrency(totalExpense)}</p>
            </div>
            <div className="bg-red-400 bg-opacity-30 p-3 rounded-lg flex-shrink-0">
              <TrendingDown size={24} />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between min-h-[80px]">
            <div className="flex-1 min-w-0 pr-4">
              <p className="text-green-100 text-sm font-medium">Total Tabungan</p>
              <p className="text-xl sm:text-2xl font-bold break-words leading-tight">{formatCurrency(totalSavings)}</p>
            </div>
            <div className="bg-green-400 bg-opacity-30 p-3 rounded-lg flex-shrink-0">
              <PiggyBank size={24} />
            </div>
          </div>
        </div>

        <div className={`bg-gradient-to-br ${balance >= 0 ? 'from-emerald-500 to-emerald-600' : 'from-orange-500 to-orange-600'} rounded-xl p-6 text-white`}>
          <div className="flex items-center justify-between min-h-[80px]">
            <div className="flex-1 min-w-0 pr-4">
              <p className={`${balance >= 0 ? 'text-emerald-100' : 'text-orange-100'} text-sm font-medium`}>Saldo</p>
              <p className="text-xl sm:text-2xl font-bold break-words leading-tight">{formatCurrency(balance)}</p>
            </div>
            <div className={`${balance >= 0 ? 'bg-emerald-400' : 'bg-orange-400'} bg-opacity-30 p-3 rounded-lg flex-shrink-0`}>
              <Target size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Transaksi Terbaru</h2>
            <Calendar size={20} className="text-gray-400" />
          </div>
          
          {recentTransactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>Belum ada transaksi</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {transaction.type === 'income' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{formatDate(transaction.date)}</p>
                    </div>
                  </div>
                  <div className={`font-semibold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Targets Progress */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Progress Target</h2>
            <Target size={20} className="text-gray-400" />
          </div>
          
          {targets.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>Belum ada target</p>
            </div>
          ) : (
            <div className="space-y-4">
              {targets.slice(0, 3).map((target) => {
                const progress = (target.currentAmount / target.targetAmount) * 100;
                return (
                  <div key={target.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-800">{target.name}</p>
                      <p className="text-sm text-gray-500">{Math.round(progress)}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{formatCurrency(target.currentAmount)}</span>
                      <span>{formatCurrency(target.targetAmount)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;