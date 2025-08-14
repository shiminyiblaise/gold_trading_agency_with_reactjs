import React, { useState } from 'react';
import { Edit2, Trash2, GripVertical, Check, X } from 'lucide-react';
import { TodoItem as TodoItemType } from '../types';
import { formatCFA, calculateItemTotal } from '../utils/priceCalculator';

interface TodoItemProps {
  item: TodoItemType;
  onUpdate: (item: TodoItemType) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent, item: TodoItemType) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, targetId: string) => void;
  isDragging: boolean;
}

const TodoItem: React.FC<TodoItemProps> = ({
  item,
  onUpdate,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
  isDragging,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [editDescription, setEditDescription] = useState(item.description);
  const [editQuantity, setEditQuantity] = useState(item.quantity || 1);
  const [editPrice, setEditPrice] = useState(item.pricePerKg);

  // Handle save edit
  const handleSaveEdit = () => {
    onUpdate({
      ...item,
      name: editName,
      description: editDescription,
      quantity: editQuantity,
      pricePerKg: editPrice,
    });
    setIsEditing(false);
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditName(item.name);
    setEditDescription(item.description);
    setEditQuantity(item.quantity || 1);
    setEditPrice(item.pricePerKg);
    setIsEditing(false);
  };

  // Toggle completion status
  const toggleCompleted = () => {
    onUpdate({ ...item, completed: !item.completed });
  };

  const itemTotal = calculateItemTotal(item);
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, item)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, item.id)}
      className={`
        bg-white rounded-lg shadow-md border transition-all duration-200 hover:shadow-lg
        ${isDragging ? 'opacity-50 transform rotate-2' : ''}
        ${item.completed ? 'opacity-75 bg-gray-50' : ''}
      `}
    >
      <div className="p-4">
        {/* Drag handle and item header */}
        <div className="flex items-start gap-3">
          <div className="cursor-move text-gray-400 hover:text-gray-600 mt-2">
            <GripVertical size={20} />
          </div>
          
          {/* Item image */}
          <img
            src={item.image}
            alt={item.name}
            className="w-16 h-16 object-cover rounded-lg"
          />
          
          {/* Item content */}
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Item name"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Item description"
                  rows={2}
                />
                <div className="flex gap-2">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Quantity (kg)</label>
                    <input
                      type="number"
                      value={editQuantity}
                      onChange={(e) => setEditQuantity(parseInt(e.target.value) || 1)}
                      min="1"
                      className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Price/kg (CFA)</label>
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(parseInt(e.target.value) || 0)}
                      min="0"
                      className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveEdit}
                    className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition-colors flex items-center gap-1"
                  >
                    <Check size={16} />
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="bg-gray-500 text-white px-3 py-1 rounded-md hover:bg-gray-600 transition-colors flex items-center gap-1"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={toggleCompleted}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <h3 className={`font-semibold text-lg ${item.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                    {item.name}
                  </h3>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {item.quantity || 1} kg
                    </span>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      {formatCFA(item.pricePerKg)}/kg
                    </span>
                  </div>
                </div>
                <p className={`text-sm mb-3 ${item.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.description}
                </p>
                
                {/* Price information */}
                <div className="mb-3 p-2 bg-gray-50 rounded-md">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Price:</span>
                    <span className={`font-semibold ${item.completed ? 'text-gray-500' : 'text-green-600'}`}>
                      {formatCFA(itemTotal)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {item.quantity || 1} kg × {formatCFA(item.pricePerKg)}/kg
                  </div>
                </div>
                
                {/* Action buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition-colors flex items-center gap-1"
                  >
                    <Edit2 size={14} />
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-colors flex items-center gap-1"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;