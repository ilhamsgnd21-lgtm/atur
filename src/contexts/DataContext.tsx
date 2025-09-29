import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transaction, SavingsRecord, Target } from '../types';
import { useAuth } from './AuthContext';

interface DataContextType {
  transactions: Transaction[];
  savings: SavingsRecord[];
  targets: Target[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'userId' | 'createdAt'>) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  addSavings: (savings: Omit<SavingsRecord, 'id' | 'userId' | 'createdAt'>) => void;
  addTarget: (target: Omit<Target, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  updateTarget: (id: string, updates: Partial<Target>) => void;
  deleteTarget: (id: string) => void;
  getTotalIncome: () => number;
  getTotalExpense: () => number;
  getTotalSavings: () => number;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savings, setSavings] = useState<SavingsRecord[]>([]);
  const [targets, setTargets] = useState<Target[]>([]);

  useEffect(() => {
    if (user) {
      const allTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
      const allSavings = JSON.parse(localStorage.getItem('savings') || '[]');
      const allTargets = JSON.parse(localStorage.getItem('targets') || '[]');

      setTransactions(allTransactions.filter((t: Transaction) => t.userId === user.id));
      setSavings(allSavings.filter((s: SavingsRecord) => s.userId === user.id));
      setTargets(allTargets.filter((t: Target) => t.userId === user.id));
    } else {
      setTransactions([]);
      setSavings([]);
      setTargets([]);
    }
  }, [user]);

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;

    const newTransaction: Transaction = {
      ...transactionData,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString(),
    };

    const allTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    allTransactions.push(newTransaction);
    localStorage.setItem('transactions', JSON.stringify(allTransactions));
    setTransactions(prev => [...prev, newTransaction]);
  };

  const updateTransaction = (id: string, updates: Partial<Transaction>) => {
    const allTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const updatedTransactions = allTransactions.map((t: Transaction) =>
      t.id === id ? { ...t, ...updates } : t
    );
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTransaction = (id: string) => {
    const allTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const filteredTransactions = allTransactions.filter((t: Transaction) => t.id !== id);
    localStorage.setItem('transactions', JSON.stringify(filteredTransactions));
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addSavings = (savingsData: Omit<SavingsRecord, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;

    const newSavings: SavingsRecord = {
      ...savingsData,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString(),
    };

    // Tambahkan savings
    const allSavings = JSON.parse(localStorage.getItem('savings') || '[]');
    allSavings.push(newSavings);
    localStorage.setItem('savings', JSON.stringify(allSavings));
    setSavings(prev => [...prev, newSavings]);

    // Tambahkan transaksi pengeluaran untuk memotong saldo
    const newTransaction = {
      type: "expense" as "expense",
      amount: savingsData.amount,
      category: 'Tabungan',
      description: 'Transfer ke Tabungan',
      date: new Date().toISOString(),
    };
    addTransaction(newTransaction);
  };

  const addTarget = (targetData: Omit<Target, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;

    const newTarget: Target = {
      ...targetData,
      id: Date.now().toString(),
      userId: user.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const allTargets = JSON.parse(localStorage.getItem('targets') || '[]');
    allTargets.push(newTarget);
    localStorage.setItem('targets', JSON.stringify(allTargets));
    setTargets(prev => [...prev, newTarget]);
  };

  const updateTarget = (id: string, updates: Partial<Target>) => {
    const allTargets = JSON.parse(localStorage.getItem('targets') || '[]');
    const updatedTargets = allTargets.map((t: Target) =>
      t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
    );
    localStorage.setItem('targets', JSON.stringify(updatedTargets));
    setTargets(prev => prev.map(t => t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t));
  };

  const deleteTarget = (id: string) => {
    const allTargets = JSON.parse(localStorage.getItem('targets') || '[]');
    const filteredTargets = allTargets.filter((t: Target) => t.id !== id);
    localStorage.setItem('targets', JSON.stringify(filteredTargets));
    setTargets(prev => prev.filter(t => t.id !== id));
  };

  const getTotalIncome = () => {
    return transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalExpense = () => {
    return transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalSavings = () => {
    return savings.reduce((sum, s) => sum + s.amount, 0);
  };

  return (
    <DataContext.Provider value={{
      transactions,
      savings,
      targets,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addSavings,
      addTarget,
      updateTarget,
      deleteTarget,
      getTotalIncome,
      getTotalExpense,
      getTotalSavings,
    }}>
      {children}
    </DataContext.Provider>
  );
};