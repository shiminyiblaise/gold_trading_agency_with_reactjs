import React, { useState } from 'react';
import { Plus, Store, Users, Eye, ShoppingBag, DollarSign } from 'lucide-react';
import { Seller, Buyer } from '../types';
import { formatCFA, getPriceBreakdown } from '../utils/priceCalculator';

interface SellerViewProps {
  seller: Seller;
  buyers: Buyer[];
  onAddBuyer: (buyer: Buyer) => void;
}

const SellerView: React.FC<SellerViewProps> = ({ seller, buyers, onAddBuyer }) => {
  const [isAddingBuyer, setIsAddingBuyer] = useState(false);
  const [newBuyerName, setNewBuyerName] = useState('');
  const [newBuyerEmail, setNewBuyerEmail] = useState('');
  const [selectedBuyer, setSelectedBuyer] = useState<Buyer | null>(null);

  // Get seller's buyers
  const sellerBuyers = buyers.filter(buyer => seller.buyers.includes(buyer.id));

  // Add new buyer
  const addBuyer = () => {
    if (!newBuyerName.trim() || !newBuyerEmail.trim()) return;

    const newBuyer: Buyer = {
      id: `buyer-${Date.now()}`,
      name: newBuyerName,
      email: newBuyerEmail,
      items: [], // Start with empty items, buyers will add their own
      createdAt: new Date().toISOString(),
    };

    onAddBuyer(newBuyer);

    // Reset form
    setNewBuyerName('');
    setNewBuyerEmail('');
    setIsAddingBuyer(false);
  };

  // Calculate buyer stats
  const getBuyerStats = (buyer: Buyer) => {
    const totalItems = buyer.items.length;
    const completedItems = buyer.items.filter(item => item.completed).length;
    const pendingItems = totalItems - completedItems;
    const priceBreakdown = getPriceBreakdown(buyer.items);
    
    return { 
      totalItems, 
      completedItems, 
      pendingItems,
      ...priceBreakdown
    };
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Store className="text-green-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Seller Dashboard</h1>
              <p className="text-gray-600">Welcome, {seller.name}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Total Buyers</p>
            <p className="text-lg font-semibold text-green-600">{sellerBuyers.length}</p>
          </div>
        </div>
      </div>

      {/* Add buyer button */}
      <div className="mb-6">
        <button
          onClick={() => setIsAddingBuyer(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
          Add New Buyer
        </button>
      </div>

      {/* Add buyer form */}
      {isAddingBuyer && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Buyer</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              value={newBuyerName}
              onChange={(e) => setNewBuyerName(e.target.value)}
              placeholder="Buyer name"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              value={newBuyerEmail}
              onChange={(e) => setNewBuyerEmail(e.target.value)}
              placeholder="Buyer email"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={addBuyer}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Add Buyer
            </button>
            <button
              onClick={() => setIsAddingBuyer(false)}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Buyers grid */}
      {sellerBuyers.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <Users className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No buyers yet</h3>
          <p className="text-gray-500">Add buyers to start managing their shopping lists!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sellerBuyers.map((buyer) => {
            const stats = getBuyerStats(buyer);
            return (
              <div key={buyer.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{buyer.name}</h3>
                    <p className="text-sm text-gray-600">{buyer.email}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Items:</span>
                    <span className="font-semibold">{stats.totalItems}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Completed:</span>
                    <span className="font-semibold text-green-600">{stats.completedItems}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Pending:</span>
                    <span className="font-semibold text-orange-600">{stats.pendingItems}</span>
                  </div>
                </div>

                {/* Price stats */}
                <div className="space-y-2 mb-4 pt-2 border-t border-gray-200">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Value:</span>
                    <span className="font-semibold text-green-600">{formatCFA(stats.totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Completed:</span>
                    <span className="font-semibold text-blue-600">{formatCFA(stats.completedAmount)}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mb-4">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: stats.totalItems > 0 ? `${(stats.completedItems / stats.totalItems) * 100}%` : '0%' 
                      }}
                    ></div>
                  </div>
                </div>

                {/* Action button */}
                <button
                  onClick={() => setSelectedBuyer(buyer)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Eye size={16} />
                  View Shopping List
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Buyer details modal */}
      {selectedBuyer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">{selectedBuyer.name}'s Shopping List</h2>
                <button
                  onClick={() => setSelectedBuyer(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {selectedBuyer.items.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="mx-auto text-gray-400 mb-4" size={48} />
                    <p className="text-gray-600">No items in shopping list yet</p>
                  </div>
                ) : (
                  selectedBuyer.items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-4 p-4 border rounded-lg ${
                        item.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className={`font-semibold ${item.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                          {item.name}
                        </h4>
                        <p className={`text-sm ${item.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                          {item.description}
                        </p>
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-gray-500">
                            {item.quantity || 1} kg × {formatCFA(item.pricePerKg)}/kg
                          </p>
                          <p className="text-sm font-semibold text-green-600">
                            {formatCFA((item.quantity || 1) * item.pricePerKg)}
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.completed 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {item.completed ? 'Completed' : 'Pending'}
                      </div>
                    </div>
                  ))
                )}
                
                {/* Price summary for selected buyer */}
                {selectedBuyer.items.length > 0 && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-3">Price Summary</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Total Cart Value:</p>
                        <p className="text-lg font-bold text-green-600">
                          {formatCFA(getPriceBreakdown(selectedBuyer.items).totalAmount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Completed Value:</p>
                        <p className="text-lg font-bold text-blue-600">
                          {formatCFA(getPriceBreakdown(selectedBuyer.items).completedAmount)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerView;