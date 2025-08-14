import React, { useState } from 'react';
import { Plus, Trash, ShoppingCart, DollarSign } from 'lucide-react';
import { Buyer, TodoItem as TodoItemType } from '../types';
import TodoItem from './TodoItem';
import { formatCFA, getPriceBreakdown } from '../utils/priceCalculator';

interface BuyerViewProps {
  buyer: Buyer;
  onUpdateBuyer: (buyer: Buyer) => void;
}

const BuyerView: React.FC<BuyerViewProps> = ({ buyer, onUpdateBuyer }) => {
  const [draggedItem, setDraggedItem] = useState<TodoItemType | null>(null);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemDescription, setNewItemDescription] = useState('');
  const [newItemImage, setNewItemImage] = useState('');
  const [newItemPrice, setNewItemPrice] = useState(500);

  // Handle drag start
  const handleDragStart = (e: React.DragEvent, item: TodoItemType) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  // Handle drag over
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  // Handle drop
  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    
    if (!draggedItem || draggedItem.id === targetId) {
      setDraggedItem(null);
      return;
    }

    const items = [...buyer.items];
    const draggedIndex = items.findIndex(item => item.id === draggedItem.id);
    const targetIndex = items.findIndex(item => item.id === targetId);

    // Remove dragged item and insert at target position
    items.splice(draggedIndex, 1);
    items.splice(targetIndex, 0, draggedItem);

    onUpdateBuyer({
      ...buyer,
      items,
    });

    setDraggedItem(null);
  };

  // Update item
  const updateItem = (updatedItem: TodoItemType) => {
    const updatedItems = buyer.items.map(item =>
      item.id === updatedItem.id ? updatedItem : item
    );
    onUpdateBuyer({
      ...buyer,
      items: updatedItems,
    });
  };

  // Delete item
  const deleteItem = (id: string) => {
    const updatedItems = buyer.items.filter(item => item.id !== id);
    onUpdateBuyer({
      ...buyer,
      items: updatedItems,
    });
  };

  // Add new item
  const addItem = () => {
    if (!newItemName.trim()) return;

    const newItem: TodoItemType = {
      id: `item-${Date.now()}`,
      name: newItemName,
      description: newItemDescription,
      image: newItemImage || 'https://images.pexels.com/photos/264537/pexels-photo-264537.jpeg?auto=compress&cs=tinysrgb&w=300',
      completed: false,
      quantity: 1,
      pricePerKg: newItemPrice,
    };

    onUpdateBuyer({
      ...buyer,
      items: [...buyer.items, newItem],
    });

    // Reset form
    setNewItemName('');
    setNewItemDescription('');
    setNewItemImage('');
    setNewItemPrice(500);
    setIsAddingItem(false);
  };

  // Clear all items
  const clearAllItems = () => {
    if (window.confirm('Are you sure you want to clear all items?')) {
      onUpdateBuyer({
        ...buyer,
        items: [],
      });
    }
  };

  // Get completion stats
  const completedCount = buyer.items.filter(item => item.completed).length;
  const totalCount = buyer.items.length;
  const priceBreakdown = getPriceBreakdown(buyer.items);

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart className="text-blue-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Welcome, {buyer.name}</h1>
              <p className="text-gray-600">Manage your shopping list</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Progress</p>
            <p className="text-lg font-semibold text-blue-600">
              {completedCount}/{totalCount} items
            </p>
            <p className="text-sm text-green-600 font-semibold">
              Total: {formatCFA(priceBreakdown.totalAmount)}
            </p>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="mt-4">
          <div className="bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: totalCount > 0 ? `${(completedCount / totalCount) * 100}%` : '0%' }}
            ></div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setIsAddingItem(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          Add Item
        </button>
        <button
          onClick={clearAllItems}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
        >
          <Trash size={20} />
          Clear All
        </button>
      </div>

      {/* Add item form */}
      {isAddingItem && (
        <>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
            <div className="space-y-4">
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder="Item name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                value={newItemDescription}
                onChange={(e) => setNewItemDescription(e.target.value)}
                placeholder="Item description"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="url"
                value={newItemImage}
                onChange={(e) => setNewItemImage(e.target.value)}
                placeholder="Image URL (optional)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                value={newItemPrice}
                onChange={(e) => setNewItemPrice(parseInt(e.target.value) || 500)}
                placeholder="Price per kg (CFA)"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex gap-3">
                <button
                  onClick={addItem}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Add Item
                </button>
                <button
                  onClick={() => setIsAddingItem(false)}
                  className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
          
          {/* Price summary */}
          <div className="mt-4 grid grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-xs text-blue-600 font-semibold">TOTAL CART</p>
              <p className="text-lg font-bold text-blue-800">{formatCFA(priceBreakdown.totalAmount)}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-green-600 font-semibold">COMPLETED</p>
              <p className="text-lg font-bold text-green-800">{formatCFA(priceBreakdown.completedAmount)}</p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <p className="text-xs text-orange-600 font-semibold">PENDING</p>
              <p className="text-lg font-bold text-orange-800">{formatCFA(priceBreakdown.pendingAmount)}</p>
            </div>
          </div>
        </>
      )}

      {/* Items list */}
      <div className="space-y-4">
        {buyer.items.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <ShoppingCart className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Your shopping list is empty</h3>
            <p className="text-gray-500">Add some items to get started!</p>
          </div>
        ) : (
          buyer.items.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              onUpdate={updateItem}
              onDelete={deleteItem}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              isDragging={draggedItem?.id === item.id}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default BuyerView;