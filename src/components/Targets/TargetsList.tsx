import React, { useState } from 'react';
import { Target, Plus, CreditCard as Edit, Trash2, TrendingUp } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const TargetsList: React.FC = () => {
  const { targets, addTarget, updateTarget, deleteTarget } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAddAmountOpen, setIsAddAmountOpen] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [addAmount, setAddAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !targetAmount) return;

    addTarget({
      name,
      targetAmount: parseFloat(targetAmount),
      currentAmount: 0,
      description,
      deadline: deadline || undefined,
    });

    setName('');
    setTargetAmount('');
    setDescription('');
    setDeadline('');
    setIsFormOpen(false);
  };

  const handleAddAmount = (targetId: string, currentAmount: number) => {
    if (!addAmount) return;

    updateTarget(targetId, {
      currentAmount: currentAmount + parseFloat(addAmount),
    });

    setAddAmount('');
    setIsAddAmountOpen(null);
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Target Wishlist</h1>
          <p className="text-gray-600">Buat dan pantau progress target keuangan Anda</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 flex items-center space-x-2 font-medium"
        >
          <Plus size={20} />
          <span>Buat Target</span>
        </button>
      </div>

      {/* Targets Grid */}
      {targets.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Target className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Belum ada target</h3>
            <p className="text-gray-600 mb-6">Buat target pertama Anda untuk mencapai impian finansial</p>
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-200 font-medium"
            >
              Buat Target
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {targets.map((target) => {
            const progress = (target.currentAmount / target.targetAmount) * 100;
            const isCompleted = progress >= 100;
            
            return (
              <div key={target.id} className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 text-lg">{target.name}</h3>
                    {target.description && (
                      <p className="text-gray-600 text-sm mt-1">{target.description}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => setIsAddAmountOpen(target.id)}
                      className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    >
                      <TrendingUp size={16} />
                    </button>
                    <button
                      onClick={() => deleteTarget(target.id)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className={`text-sm font-semibold ${isCompleted ? 'text-green-600' : 'text-purple-600'}`}>
                      {Math.round(progress)}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                          : 'bg-gradient-to-r from-purple-500 to-pink-500'
                      }`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{formatCurrency(target.currentAmount)}</span>
                    <span className="font-semibold text-gray-800">{formatCurrency(target.targetAmount)}</span>
                  </div>

                  {target.deadline && (
                    <div className="text-sm text-gray-600 mt-2">
                      Target: {formatDate(target.deadline)}
                    </div>
                  )}

                  {isCompleted && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-3 py-2 rounded-lg text-sm font-medium text-center">
                      🎉 Target Tercapai!
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Target Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Buat Target Baru</h2>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Plus className="rotate-45" size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Target *
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Contoh: Liburan ke Bali"
                  required
                />
              </div>

              <div>
                <label htmlFor="targetAmount" className="block text-sm font-medium text-gray-700 mb-2">
                  Target Jumlah (Rp) *
                </label>
                <input
                  type="number"
                  id="targetAmount"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="0"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Deskripsi
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Deskripsi target (opsional)"
                  rows={3}
                />
              </div>

              <div>
                <label htmlFor="deadline" className="block text-sm font-medium text-gray-700 mb-2">
                  Target Tanggal
                </label>
                <input
                  type="date"
                  id="deadline"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:from-purple-600 hover:to-pink-700 font-medium transition-all duration-200"
                >
                  Buat Target
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Amount Modal */}
      {isAddAmountOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Tambah Progress</h2>
              <button
                onClick={() => setIsAddAmountOpen(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Plus className="rotate-45" size={20} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const target = targets.find(t => t.id === isAddAmountOpen);
              if (target) {
                handleAddAmount(target.id, target.currentAmount);
              }
            }} className="space-y-4">
              <div>
                <label htmlFor="addAmount" className="block text-sm font-medium text-gray-700 mb-2">
                  Jumlah Tambahan (Rp)
                </label>
                <input
                  type="number"
                  id="addAmount"
                  value={addAmount}
                  onChange={(e) => setAddAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="0"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddAmountOpen(null)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:from-green-600 hover:to-blue-700 font-medium transition-all duration-200"
                >
                  Tambah
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TargetsList;