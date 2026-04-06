// src/context/AppContext.js
import { createContext, useContext, useReducer, useEffect } from 'react';
import { SEED_TRANSACTIONS } from '../data/seedData';

const AppContext = createContext(null);

const initialState = {
  transactions: JSON.parse(localStorage.getItem('finflow-txns') || 'null') || SEED_TRANSACTIONS,
  role:         localStorage.getItem('finflow-role')  || 'admin',
  theme:        localStorage.getItem('finflow-theme') || 'dark',
  period:       6,
  page:         'dashboard',
  nextId:       null,
};
initialState.nextId = Math.max(...initialState.transactions.map((t) => t.id)) + 1;

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TXN':
      return {
        ...state,
        transactions: [...state.transactions, { ...action.payload, id: state.nextId }],
        nextId: state.nextId + 1,
      };
    case 'EDIT_TXN':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };
    case 'DELETE_TXN':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.id),
      };
    case 'SET_ROLE':
      return { ...state, role: action.role };
    case 'SET_THEME':
      return { ...state, theme: action.theme };
    case 'SET_PERIOD':
      return { ...state, period: action.period };
    case 'SET_PAGE':
      return { ...state, page: action.page };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist transactions & preferences
  useEffect(() => {
    localStorage.setItem('finflow-txns',  JSON.stringify(state.transactions));
  }, [state.transactions]);
  useEffect(() => {
    localStorage.setItem('finflow-role',  state.role);
  }, [state.role]);
  useEffect(() => {
    localStorage.setItem('finflow-theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
