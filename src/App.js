// src/App.js
import { useState } from 'react';
import { useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import TransactionModal from './components/TransactionModal';
import Toast from './components/Toast';

export default function App() {
  const { state } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData,  setEditData]  = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openAdd  = () => { setEditData(null); setModalOpen(true); };
  const openEdit = (txn) => { setEditData(txn); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditData(null); };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div style={{
        transform: sidebarOpen ? 'translateX(0)' : undefined,
        '@media (max-width:900px)': { transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)' },
      }}>
        <Sidebar txnCount={state.transactions.length} />
      </div>

      {/* Main */}
      <div style={{ flex: 1, marginLeft: 240, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Topbar onAddClick={openAdd} onMenuClick={() => setSidebarOpen(o => !o)} />

        <main style={{ padding: 28, flex: 1 }}>
          {state.page === 'dashboard'    && <Dashboard />}
          {state.page === 'transactions' && <Transactions onEdit={openEdit} />}
          {state.page === 'insights'     && <Insights />}
        </main>
      </div>

      {/* Modal */}
      {modalOpen && (
        <TransactionModal editData={editData} onClose={closeModal} />
      )}

      <Toast />
    </div>
  );
}
