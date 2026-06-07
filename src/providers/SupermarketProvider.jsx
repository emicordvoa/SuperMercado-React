/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { seedData } from '../data/seedData.js';
import { createId } from '../utils/ids.js';
import { calculateSaleTotals, createSaleCode } from '../utils/sales.js';

const STORAGE_KEY = 'supermarket-mvp-state-v1';

const initialState = {
  categories: [],
  products: [],
  sales: [],
  stockMovements: [],
  settings: { taxRate: 13 },
  themeMode: 'light',
  cart: [],
};

function loadInitialState() {
  if (typeof window === 'undefined') {
    return initialState;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.warn('No se pudo cargar el estado desde localStorage', error);
  }

  return seedData;
}

function reducer(state, action) {
  switch (action.type) {
    case 'addProduct': {
      const newProduct = { ...action.payload, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      return { ...state, products: [...state.products, newProduct] };
    }
    case 'updateProduct': {
      return {
        ...state,
        products: state.products.map((product) => (product.id === action.payload.id ? { ...product, ...action.payload, updatedAt: new Date().toISOString() } : product)),
      };
    }
    case 'deleteProduct': {
      const { productId, hasSales } = action.payload;
      if (hasSales) {
        return {
          ...state,
          products: state.products.map((product) => (product.id === productId ? { ...product, isActive: false, updatedAt: new Date().toISOString() } : product)),
        };
      }

      return { ...state, products: state.products.filter((product) => product.id !== productId) };
    }
    case 'addCategory': {
      return { ...state, categories: [...state.categories, action.payload] };
    }
    case 'updateCategory': {
      return {
        ...state,
        categories: state.categories.map((category) => (category.id === action.payload.id ? { ...category, ...action.payload } : category)),
      };
    }
    case 'deleteCategory': {
      return { ...state, categories: state.categories.filter((category) => category.id !== action.payload) };
    }
    case 'addToCart': {
      const existing = state.cart.find((item) => item.productId === action.payload.productId);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) => item.productId === action.payload.productId ? { ...item, quantity: item.quantity + 1 } : item),
        };
      }
      return { ...state, cart: [...state.cart, { productId: action.payload.productId, quantity: 1 }] };
    }
    case 'updateCartItemQuantity': {
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === action.payload.productId ? { ...item, quantity: Math.max(1, action.payload.quantity) } : item,
        ),
      };
    }
    case 'removeFromCart': {
      return { ...state, cart: state.cart.filter((item) => item.productId !== action.payload) };
    }
    case 'clearCart': {
      return { ...state, cart: [] };
    }
    case 'completeSale': {
      const { cartItems } = action.payload;
      const { saleItems, subtotal, taxAmount, total } = calculateSaleTotals(cartItems, state.products, state.settings.taxRate);
      const newSale = {
        id: createId('sale'),
        code: createSaleCode(),
        items: saleItems,
        subtotal,
        taxRate: state.settings.taxRate,
        taxAmount,
        total,
        createdAt: new Date().toISOString(),
      };
      const productUpdates = state.products.map((product) => {
        const item = saleItems.find((saleItem) => saleItem.productId === product.id);
        if (!item) return product;
        return { ...product, stock: product.stock - item.quantity, updatedAt: new Date().toISOString() };
      });
      const newMovements = saleItems.map((item) => {
        const product = state.products.find((productItem) => productItem.id === item.productId);
        return {
          productId: item.productId,
          type: 'out',
          quantity: item.quantity,
          previousStock: product?.stock ?? 0,
          newStock: Math.max((product?.stock ?? 0) - item.quantity, 0),
          reason: `Venta ${newSale.code}`,
          createdAt: new Date().toISOString(),
        };
      });
      return {
        ...state,
        sales: [newSale, ...state.sales],
        products: productUpdates,
        stockMovements: [...newMovements, ...state.stockMovements],
        cart: [],
      };
    }
    case 'adjustStock': {
      const { productId, quantity, type, reason, previousStock, newStock } = action.payload;
      const currentProduct = state.products.find((product) => product.id === productId);
      const previous = previousStock ?? currentProduct?.stock ?? 0;
      const calculatedNewStock = newStock ?? Math.max(type === 'in' ? previous + quantity : previous - quantity, 0);
      return {
        ...state,
        products: state.products.map((product) => {
          if (product.id !== productId) return product;
          return { ...product, stock: calculatedNewStock, updatedAt: new Date().toISOString() };
        }),
        stockMovements: [
          {
            productId,
            type,
            quantity,
            previousStock: previous,
            newStock: calculatedNewStock,
            reason,
            createdAt: new Date().toISOString(),
          },
          ...state.stockMovements,
        ],
      };
    }
    case 'updateSettings': {
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };
    }
    case 'updateThemeMode': {
      return {
        ...state,
        themeMode: action.payload,
      };
    }
    default:
      return state;
  }
}

const SupermarketContext = createContext(null);

export function SupermarketProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, loadInitialState);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const data = {
      categories: state.categories,
      products: state.products,
      sales: state.sales,
      stockMovements: state.stockMovements,
      settings: state.settings,
      themeMode: state.themeMode,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [state.categories, state.products, state.sales, state.stockMovements, state.settings, state.themeMode]);

  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

  return <SupermarketContext.Provider value={value}>{children}</SupermarketContext.Provider>;
}

export function useSupermarketContext() {
  const context = useContext(SupermarketContext);
  if (!context) {
    throw new Error('useSupermarketContext must be used inside SupermarketProvider');
  }
  return context;
}
