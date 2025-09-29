import React, { useState } from 'react';
import { History, TrendingUp, TrendingDown, PiggyBank, Calendar, Filter } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const HistoryView: React.FC = () => {
  const { transactions, savings } = useData();
  const [filter, setFilter] = useState<'all' | 'income' | 'expense' | 'savings'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');

  // Combine all financial activities
  const allActivities = [
    ...transactions.map(t => ({
      ...t,
      activityType: t.type as 'income' | 'expense',
    })),
    ...savings.map(s => ({
      ...s,
      type: 'savings' as const,
      activityType: 'savings' as const,
      category: 'Tabungan',
    })),
  ];

  // Filter activities
  const filteredActivities = allActivities.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'savings') return activity.activityType === 'savings';
    return activity.activityType === filter;
  });

  // Sort activities
  const sortedActivities = filteredActivities.sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return b.amount - a.amount;
    }
  });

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
      month: 'long',
      year: 'numeric',
      weekday: 'long',
    });
  };

  const getActivityIcon = (activityType: string) => {
    switch (activityType) {
      case 'income':
        return <TrendingUp size={20} />;
      case 'expense':
        return <TrendingDown size={20} />;
      case 'savings':
        return <PiggyBank size={20} />;
      default:
        return <History size={20} />;
    }
  };

  const getActivityColor = (activityType: string) => {
    switch (activityType) {
      case 'income':
        return 'bg-green-100 text-green-600';
      case 'expense':
        return 'bg-red-100 text-red-600';
      case 'savings':
        return 'bg-blue-100 text-blue-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getAmountColor = (activityType: string) => {
    switch (activityType) {
      case 'income':
      case 'savings':
        return 'text-green-600';
      case 'expense':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getAmountPrefix = (activityType: string) => {
    switch (activityType) {
      case 'income':
      case 'savings':
        return '+';
      case 'expense':
        return '-';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Riwayat</h1>
        <p className="text-gray-600">Lihat semua aktivitas keuangan Anda</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-400" />
            <span className="font-medium text-gray-700">Filter:</span>
            <div className="flex items-center space-x-2">
              {[
                { key: 'all', label: 'Semua' },
                { key: 'income', label: 'Pemasukan' },
                { key: 'expense', label: 'Pengeluaran' },
                { key: 'savings', label: 'Tabungan' },
              ].map((option) => (
                <button
                  key={option.key}
                  onClick={() => setFilter(option.key as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === option.key
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="font-medium text-gray-700">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'amount')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="date">Tanggal</option>
              <option value="amount">Jumlah</option>
            </select>
          </div>
        </div>
      </div>

      {/* Activities List */}
      <div className="bg-white rounded-xl shadow-sm border">
        {sortedActivities.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <History className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Tidak ada riwayat</h3>
            <p className="text-gray-600">Belum ada aktivitas finansial yang dapat ditampilkan</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {sortedActivities.map((activity) => (
              <div key={`${activity.activityType}-${activity.id}`} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${getActivityColor(activity.activityType)}`}>
                      {getActivityIcon(activity.activityType)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{activity.description}</h3>
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <span>{activity.category}</span>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{formatDate(activity.date)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-semibold ${getAmountColor(activity.activityType)}`}>
                      {getAmountPrefix(activity.activityType)}{formatCurrency(activity.amount)}
                    </div>
                    <div className="text-xs text-gray-500 capitalize">
                      {activity.activityType === 'savings' ? 'Tabungan' : 
                       activity.activityType === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-700 font-medium">Total Pemasukan</p>
              <p className="text-2xl font-bold text-green-800">
                {formatCurrency(
                  filteredActivities
                    .filter(a => a.activityType === 'income')
                    .reduce((sum, a) => sum + a.amount, 0)
                )}
              </p>
            </div>
            <TrendingUp className="text-green-600" size={24} />
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-700 font-medium">Total Pengeluaran</p>
              <p className="text-2xl font-bold text-red-800">
                {formatCurrency(
                  filteredActivities
                    .filter(a => a.activityType === 'expense')
                    .reduce((sum, a) => sum + a.amount, 0)
                )}
              </p>
            </div>
            <TrendingDown className="text-red-600" size={24} />
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-700 font-medium">Total Tabungan</p>
              <p className="text-2xl font-bold text-blue-800">
                {formatCurrency(
                  filteredActivities
                    .filter(a => a.activityType === 'savings')
                    .reduce((sum, a) => sum + a.amount, 0)
                )}
              </p>
            </div>
            <PiggyBank className="text-blue-600" size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryView;