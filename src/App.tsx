import React, { useState, useEffect } from 'react';
import { LogOut } from 'lucide-react';
import { AppState, Buyer, Seller } from './types';
import { 
  loadBuyers, 
  saveBuyers, 
  loadSellers, 
  saveSellers, 
  loadAppState, 
  saveAppState 
} from './utils/localStorage';
import LoginForm from './components/LoginForm';
import BuyerView from './components/BuyerView';
import SellerView from './components/SellerView';

function App() {
  // Application state
  const [appState, setAppState] = useState<AppState>({
    currentUser: null,
    buyers: [],
    sellers: [],
  });

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedBuyers = loadBuyers();
    const savedSellers = loadSellers();
    const savedAppState = loadAppState();

    setAppState({
      currentUser: savedAppState.currentUser || null,
      currentBuyerId: savedAppState.currentBuyerId,
      currentSellerId: savedAppState.currentSellerId,
      buyers: savedBuyers,
      sellers: savedSellers,
    });
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    saveBuyers(appState.buyers);
    saveSellers(appState.sellers);
    saveAppState({
      currentUser: appState.currentUser,
      currentBuyerId: appState.currentBuyerId,
      currentSellerId: appState.currentSellerId,
    });
  }, [appState]);

  // Handle user login
  const handleLogin = (userType: 'buyer' | 'seller', userId: string) => {
    setAppState(prev => ({
      ...prev,
      currentUser: userType,
      currentBuyerId: userType === 'buyer' ? userId : undefined,
      currentSellerId: userType === 'seller' ? userId : undefined,
    }));
  };

  // Handle user logout
  const handleLogout = () => {
    setAppState(prev => ({
      ...prev,
      currentUser: null,
      currentBuyerId: undefined,
      currentSellerId: undefined,
    }));
  };

  // Create new buyer
  const createBuyer = (buyer: Buyer) => {
    setAppState(prev => ({
      ...prev,
      buyers: [...prev.buyers, buyer],
    }));
  };

  // Create new seller
  const createSeller = (seller: Seller) => {
    setAppState(prev => ({
      ...prev,
      sellers: [...prev.sellers, seller],
    }));
  };

  // Update buyer
  const updateBuyer = (updatedBuyer: Buyer) => {
    setAppState(prev => ({
      ...prev,
      buyers: prev.buyers.map(buyer =>
        buyer.id === updatedBuyer.id ? updatedBuyer : buyer
      ),
    }));
  };

  // Add buyer to seller (when seller creates a new buyer)
  const addBuyerToSeller = (newBuyer: Buyer) => {
    // First add the buyer to the buyers list
    setAppState(prev => ({
      ...prev,
      buyers: [...prev.buyers, newBuyer],
    }));

    // Then add the buyer ID to the current seller's buyers list
    if (appState.currentSellerId) {
      setAppState(prev => ({
        ...prev,
        sellers: prev.sellers.map(seller =>
          seller.id === appState.currentSellerId
            ? { ...seller, buyers: [...seller.buyers, newBuyer.id] }
            : seller
        ),
      }));
    }
  };

  // Get current user data
  const getCurrentBuyer = (): Buyer | null => {
    if (!appState.currentBuyerId) return null;
    return appState.buyers.find(buyer => buyer.id === appState.currentBuyerId) || null;
  };

  const getCurrentSeller = (): Seller | null => {
    if (!appState.currentSellerId) return null;
    return appState.sellers.find(seller => seller.id === appState.currentSellerId) || null;
  };

  // Render login form if no user is logged in
  if (!appState.currentUser) {
    return (
      <LoginForm
        onLogin={handleLogin}
        buyers={appState.buyers}
        sellers={appState.sellers}
        onCreateBuyer={createBuyer}
        onCreateSeller={createSeller}
      />
    );
  }

  // Get current user data
  const currentBuyer = getCurrentBuyer();
  const currentSeller = getCurrentSeller();

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header with logout */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">
              Todo Shopping App - {appState.currentUser === 'buyer' ? 'Buyer' : 'Seller'} Dashboard
            </h1>
            <button
              onClick={handleLogout}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="py-6">
        {appState.currentUser === 'buyer' && currentBuyer ? (
          <BuyerView
            buyer={currentBuyer}
            onUpdateBuyer={updateBuyer}
          />
        ) : appState.currentUser === 'seller' && currentSeller ? (
          <SellerView
            seller={currentSeller}
            buyers={appState.buyers}
            onAddBuyer={addBuyerToSeller}
          />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">User data not found. Please log in again.</p>
            <button
              onClick={handleLogout}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;