// Type definitions for the todo application
export interface TodoItem {
  id: string;
  name: string;
  description: string;
  image: string;
  completed: boolean;
  quantity?: number;
  pricePerKg: number; // Price per kg in CFA
}

export interface Buyer {
  id: string;
  name: string;
  email: string;
  items: TodoItem[];
  createdAt: string;
}

export interface Seller {
  id: string;
  name: string;
  email: string;
  buyers: string[]; // Array of buyer IDs
}

export interface AppState {
  currentUser: 'buyer' | 'seller' | null;
  currentBuyerId?: string;
  currentSellerId?: string;
  buyers: Buyer[];
  sellers: Seller[];
}