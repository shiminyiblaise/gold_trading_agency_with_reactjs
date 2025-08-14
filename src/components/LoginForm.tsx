import React, { useState } from 'react';
import { Store, ShoppingCart, User } from 'lucide-react';
import { Buyer, Seller } from '../types';
import { getDefaultItems } from '../utils/defaultItems';

interface LoginFormProps {
  onLogin: (userType: 'buyer' | 'seller', userId: string) => void;
  buyers: Buyer[];
  sellers: Seller[];
  onCreateBuyer: (buyer: Buyer) => void;
  onCreateSeller: (seller: Seller) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onLogin,
  buyers,
  sellers,
  onCreateBuyer,
  onCreateSeller,
}) => {
  const [userType, setUserType] = useState<'buyer' | 'seller'>('buyer');
  const [isNewUser, setIsNewUser] = useState(true);
  const [selectedUser, setSelectedUser] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');

  const handleLogin = () => {
    if (isNewUser) {
      // Create new user
      if (!newUserName.trim() || !newUserEmail.trim()) return;

      if (userType === 'buyer') {
        const newBuyer: Buyer = {
          id: `buyer-${Date.now()}`,
          name: newUserName,
          email: newUserEmail,
          items: getDefaultItems(), // Start with default items
          createdAt: new Date().toISOString(),
        };
        onCreateBuyer(newBuyer);
        onLogin('buyer', newBuyer.id);
      } else {
        const newSeller: Seller = {
          id: `seller-${Date.now()}`,
          name: newUserName,
          email: newUserEmail,
          buyers: [],
        };
        onCreateSeller(newSeller);
        onLogin('seller', newSeller.id);
      }
    } else {
      // Login existing user
      if (!selectedUser) return;
      onLogin(userType, selectedUser);
    }
  };

  const currentUsers = userType === 'buyer' ? buyers : sellers;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            {userType === 'buyer' ? (
              <ShoppingCart className="text-blue-600" size={48} />
            ) : (
              <Store className="text-green-600" size={48} />
            )}
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Todo Shopping App</h1>
          <p className="text-gray-600">Choose your role to get started</p>
        </div>

        {/* User type selection */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setUserType('buyer')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              userType === 'buyer'
                ? 'border-blue-600 bg-blue-50 text-blue-600'
                : 'border-gray-300 text-gray-600 hover:border-gray-400'
            }`}
          >
            <ShoppingCart className="mx-auto mb-1" size={24} />
            <div className="text-sm font-semibold">Buyer</div>
          </button>
          <button
            onClick={() => setUserType('seller')}
            className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
              userType === 'seller'
                ? 'border-green-600 bg-green-50 text-green-600'
                : 'border-gray-300 text-gray-600 hover:border-gray-400'
            }`}
          >
            <Store className="mx-auto mb-1" size={24} />
            <div className="text-sm font-semibold">Seller</div>
          </button>
        </div>

        {/* New vs existing user */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setIsNewUser(true)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-colors ${
              isNewUser
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            New User
          </button>
          <button
            onClick={() => setIsNewUser(false)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-colors ${
              !isNewUser
                ? 'bg-gray-800 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Existing User
          </button>
        </div>

        {/* Form fields */}
        <div className="space-y-4">
          {isNewUser ? (
            <>
              <input
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </>
          ) : (
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select existing {userType}</option>
              {currentUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          )}

          <button
            onClick={handleLogin}
            disabled={
              isNewUser
                ? !newUserName.trim() || !newUserEmail.trim()
                : !selectedUser
            }
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
              userType === 'buyer'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isNewUser ? `Create ${userType} account` : `Login as ${userType}`}
          </button>
        </div>

        {/* Info text */}
        <div className="mt-6 text-center text-sm text-gray-600">
          {userType === 'buyer' ? (
            <p>As a buyer, you can manage your personal shopping list with rice, beans, and maggi as default items.</p>
          ) : (
            <p>As a seller, you can add buyers and monitor their shopping activities.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginForm;