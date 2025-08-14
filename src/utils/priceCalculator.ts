import { TodoItem } from '../types';

// Format CFA currency
export const formatCFA = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Calculate total price for an item
export const calculateItemTotal = (item: TodoItem): number => {
  return item.pricePerKg * (item.quantity || 1);
};

// Calculate total for all items
export const calculateCartTotal = (items: TodoItem[]): number => {
  return items.reduce((total, item) => total + calculateItemTotal(item), 0);
};

// Calculate total for completed items only
export const calculateCompletedTotal = (items: TodoItem[]): number => {
  return items
    .filter(item => item.completed)
    .reduce((total, item) => total + calculateItemTotal(item), 0);
};

// Get price breakdown
export const getPriceBreakdown = (items: TodoItem[]) => {
  const totalItems = items.length;
  const completedItems = items.filter(item => item.completed).length;
  const totalAmount = calculateCartTotal(items);
  const completedAmount = calculateCompletedTotal(items);
  const pendingAmount = totalAmount - completedAmount;

  return {
    totalItems,
    completedItems,
    totalAmount,
    completedAmount,
    pendingAmount,
  };
};