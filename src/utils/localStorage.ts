import { AppState, Buyer, Seller } from '../types';

// Local storage keys
const STORAGE_KEYS = {
  APP_STATE: 'todo_app_state',
  BUYERS: 'todo_buyers',
  SELLERS: 'todo_sellers',
};

// Save data to local storage
export const saveToLocalStorage = (key: string, data: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

// Load data from local storage
export const loadFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return defaultValue;
  }
};

// Save buyers to local storage
export const saveBuyers = (buyers: Buyer[]): void => {
  saveToLocalStorage(STORAGE_KEYS.BUYERS, buyers);
};

// Load buyers from local storage
export const loadBuyers = (): Buyer[] => {
  return loadFromLocalStorage<Buyer[]>(STORAGE_KEYS.BUYERS, []);
};

// Save sellers to local storage
export const saveSellers = (sellers: Seller[]): void => {
  saveToLocalStorage(STORAGE_KEYS.SELLERS, sellers);
};

// Load sellers from local storage
export const loadSellers = (): Seller[] => {
  return loadFromLocalStorage<Seller[]>(STORAGE_KEYS.SELLERS, []);
};

// Save app state to local storage
export const saveAppState = (state: Partial<AppState>): void => {
  saveToLocalStorage(STORAGE_KEYS.APP_STATE, state);
};

// Load app state from local storage
export const loadAppState = (): Partial<AppState> => {
  return loadFromLocalStorage<Partial<AppState>>(STORAGE_KEYS.APP_STATE, {});
};