// src/components/TransactionModal.js
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/seedData';
import { today } from '../utils/helpers';

const s = {
  backdrop: {
    position: 'fixed', inset: 0, background: 'var(--modal-bg)',
    zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center',
    animation: 'fadeIn 0.2s ease',
  },
  modal: {
    background: 'var(--bg2)', border: '1px solid var(--border2)',
    borderRadius: 14, padding: 28, width: '100%', maxWidth: 440, margin: 16,
    animation: 'slideUp 0.25s ease',
  },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  title: { fontFamily: "'DM Serif Display', serif", fontSize: 20, color: 'var(--text)' },
  closeBtn: {
    background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer', padding: 4,
    borderRadius: 6, display: 'flex', alignItems: 'center',
  },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  group: { marginBottom: 16 },
  label: { fontSize: 12, color: 'var(--text2)', marginBottom: 6, display: 'block' },
  input: {
    width: '100%', background: 'var(--bg3)', border: '1px solid var(--border2)',
    color: 'var(--text)', padding: '10px 12px', borderRadius: 8,
    fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none',
    transition: 'border-color 0.2s',
  },
  actions: { display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' },
  btnGhost: {
    padding: '9px 18px', borderRadius: 8, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', fontWeight: 500, background: 'var(--bg3)', color: 'var(--text)',
    border: '1px solid var(--border2)',
  },
  btnPrimary: {
    padding: '9px 18px', borderRadius: 8, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', fontWeight: 500, background: 'var(--accent)', color: '#fff', border: 'none',
  },
};

const EMPTY = { type: 'expense', amount: '', desc: '', cat: 'Food & Dining', date: today() };

export default function TransactionModal({ editData, onClose }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editData) {
      setForm({ type: editData.type, amount: editData.amount, desc: editData.desc, cat: editData.cat, date: editData.date });
    } else {
      setForm(EMPTY);
    }
    setError('');
  }, [editData]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.amount || Number(form.amount) <= 0) { setError('Please enter a valid amount.'); return; }
    if (!form.desc.trim()) { setError('Please enter a description.'); return; }
    if (!form.date) { setError('Please select a date.'); return; }
    const payload = { ...form, amount: Number(form.amount) };
    if (editData) {
      dispatch({ type: 'EDIT_TXN', payload: { id: editData.id, ...payload } });
    } else {
      dispatch({ type: 'ADD_TXN', payload });
    }
    onClose();
  };

  return (
    <>
      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        .form-input:focus { border-color: var(--accent) !important; }
      `}</style>
      <div style={s.backdrop} onClick={e => e.target === e.currentTarget && onClose()}>
        <div style={s.modal}>
          <div style={s.header}>
            <div style={s.title}>{editData ? 'Edit Transaction' : 'Add Transaction'}</div>
            <button style={s.closeBtn} onClick={onClose}><X size={18} /></button>
          </div>

          <div style={s.row}>
            <div style={s.group}>
              <label style={s.label}>Type</label>
              <select className="form-input" style={s.input} value={form.type} onChange={e => set('type', e.target.value)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div style={s.group}>
              <label style={s.label}>Amount (₹)</label>
              <input className="form-input" style={s.input} type="number" placeholder="0.00" min="0"
                value={form.amount} onChange={e => set('amount', e.target.value)} />
            </div>
          </div>

          <div style={s.group}>
            <label style={s.label}>Description</label>
            <input className="form-input" style={s.input} type="text" placeholder="e.g. Grocery shopping"
              value={form.desc} onChange={e => set('desc', e.target.value)} />
          </div>

          <div style={s.row}>
            <div style={s.group}>
              <label style={s.label}>Category</label>
              <select className="form-input" style={s.input} value={form.cat} onChange={e => set('cat', e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={s.group}>
              <label style={s.label}>Date</label>
              <input className="form-input" style={s.input} type="date" value={form.date}
                onChange={e => set('date', e.target.value)} />
            </div>
          </div>

          {error && <div style={{ color: 'var(--red)', fontSize: 12, marginBottom: 8 }}>{error}</div>}

          <div style={s.actions}>
            <button style={s.btnGhost} onClick={onClose}>Cancel</button>
            <button style={s.btnPrimary} onClick={handleSave}>
              {editData ? 'Update Transaction' : 'Save Transaction'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
