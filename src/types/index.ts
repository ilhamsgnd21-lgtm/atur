export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
  createdAt: string;
}

export interface SavingsRecord {
  id: string;
  userId: string;
  amount: number;
  description: string;
  date: string;
  createdAt: string;
}

export interface Target {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  description: string;
  deadline?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}