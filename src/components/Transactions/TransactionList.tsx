import React, { useState } from 'react';
import { PlusCircle, CreditCard as Edit, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import TransactionForm from './TransactionForm';

const TransactionList: React.FC = () => {
  const { transactions, updateTransaction, deleteTransaction } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<string | null>(null);
  const [editDescription, setEditDescription] = useState('');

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
    });
  };

  const handleEdit = (transaction: any) => {
    setEditingTransaction(transaction.id);
    setEditDescription(transaction.description);
  };

  const handleSaveEdit = (id: string) => {
    updateTransaction(id, { description: editDescription });
    setEditingTransaction(null);
  };

  const handleCancelEdit = () => {
    setEditingTransaction(null);
    setEditDescription('');
  };

  const sortedTransactions = transactions.sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Transaksi</h1>
          <p className="text-gray-600">Kelola pemasukan dan pengeluaran Anda</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 font-medium"
        >
          <PlusCircle size={20} />
          <span>Tambah Transaksi</span>
        </button>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-xl shadow-sm border">
        {sortedTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <PlusCircle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Belum ada transaksi</h3>
            <p className="text-gray-600 mb-6">Mulai dengan menambahkan transaksi pertama Anda</p>
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 font-medium"
            >
              Tambah Transaksi
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {sortedTransactions.map((transaction) => (
              <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {transaction.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                    </div>
                    <div className="flex-1">
                      {editingTransaction === transaction.id ? (
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            className="flex-1 px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(transaction.id)}
                          />
                          <button
                            onClick={() => handleSaveEdit(transaction.id)}
                            className="text-green-600 hover:text-green-700 font-medium text-sm"
                          >
                            Simpan
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="text-gray-600 hover:text-gray-700 font-medium text-sm"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <>
                          <h3 className="font-semibold text-gray-800">{transaction.description}</h3>
                          <p className="text-sm text-gray-600">{transaction.category} • {formatDate(transaction.date)}</p>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className={`text-right font-semibold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <span className="text-lg">
                        {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                      </span>
                    </div>
                    {editingTransaction !== transaction.id && (
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(transaction)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => deleteTransaction(transaction.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <TransactionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
};

export default TransactionList;