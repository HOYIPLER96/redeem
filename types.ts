
export interface User {
  id: string;
  name: string;
  avatar: string;
  points: number;
  totalEarned: number;
  role: 'admin' | 'member';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  category: 'education' | 'household' | 'behavior' | 'health';
  icon: string;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  cost: number;
  stock: number;
  imageUrl: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'earn' | 'spend';
  amount: number;
  description: string;
  timestamp: number;
}
