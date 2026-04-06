// src/components/Transactions.js
import { useState } from 'react';
import { Search, ArrowUpDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { fmt, formatDate } from '../utils/helpers';
import { CAT_COLORS } from '../data/seedData';

const s = {
  toolbar: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' },
  searchWrap: { flex: 1, minWidth: 180, position: 'relative' },
  searchIcon: { position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text2)' },
  searchInput: {
    width: '100%', background: 'var(--bg2)', border: '1px solid var(--border2)',
    color: 'var(--text)', padding: '9px 12px 9px 36px', borderRadius: 8,
    fontSize: 13, fontFamily: "'DM Sans', sans-serif", outline: 'none',
  },
  filterSelect: {
    background: 'var(--bg2)', border: '1px solid var(--border2)', color: 'var(--text)',
    padding: '9px 12px', borderRadius: 8, fontSize: 13,
    fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', outline: 'none',
  },
  tableWrap: {
    background: 'var(--bg2)', border: '1px solid var(--border)',
    borderRadius: 14, overflow: 'hidden',
  },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    padding: '12px 18px', textAlign: 'left', fontSize: 11, letterSpacing: 0.8,
    textTransform: 'uppercase', color: 'var(--text2)', borderBottom: '1px solid var(--border)',
    fontWeight: 500, cursor: 'pointer', userSelect: 'none', whiteSpace: 'nowrap',
  },
  td: { padding: '13px 18px', fontSize: 13, color: 'var(--text)', verticalAlign: 'middle' },
  badge: (type) => ({
    display: 'inline-block', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500,
    background: type === 'income' ? 'rgba(45,212,160,0.15)' : 'rgba(240,79,94,0.15)',
    color: type === 'income' ? 'var(--green)' : 'var(--red)',
  }),
  amt: (type) => ({
    color: type === 'income' ? 'var(--green)' : 'var(--red)', fontWeight: 500,
  }),
  actionBtn: (danger) => ({
    padding: '5px 10px', fontSize: 11, borderRadius: 6, cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
    background: danger ? 'rgba(240,79,94,0.1)' : 'var(--bg3)',
    color: danger ? 'var(--red)' : 'var(--text)',
    border: danger ? '1px solid rgba(240,79,94,0.2)' : '1px solid var(--border2)',
    transition: 'all 0.2s',
  }),
  noData: { padding: 48, textAlign: 'center', color: 'var(--text2)', fontSize: 14 },
};

export default function Transactions({ onEdit }) {
  const { state, dispatch } = useApp();
  const [search, setSearch]  = useState('');
  const [typeF,  setTypeF]   = useState('');
  const [catF,   setCatF]    = useState('');
  const [sortKey, setSortKey] = useState('date-desc');

  const cats = [...new Set(state.transactions.map(t => t.cat))].sort();

  let txns = [...state.transactions];
  if (search) txns = txns.filter(t =>
    t.desc.toLowerCase().includes(search.toLowerCase()) ||
    t.cat.toLowerCase().includes(search.toLowerCase())
  );
  if (typeF) txns = txns.filter(t => t.type === typeF);
  if (catF)  txns = txns.filter(t => t.cat === catF);

  const sortFns = {
    'date-desc':   (a, b) => b.date.localeCompare(a.date),
    'date-asc':    (a, b) => a.date.localeCompare(b.date),
    'amount-desc': (a, b) => b.amount - a.amount,
    'amount-asc':  (a, b) => a.amount - b.amount,
  };
  txns.sort(sortFns[sortKey] || sortFns['date-desc']);

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch({ type: 'DELETE_TXN', id });
    }
  };

  return (
    <div>
      <div style={s.toolbar}>
        <div style={s.searchWrap}>
          <span style={s.searchIcon}><Search size={14} /></span>
          <input
            style={s.searchInput}
            placeholder="Search transactions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select style={s.filterSelect} value={typeF} onChange={e => setTypeF(e.target.value)}>
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select style={s.filterSelect} value={catF} onChange={e => setCatF(e.target.value)}>
          <option value="">All Categories</option>
          {cats.map(c => <option key={c}>{c}</option>)}
        </select>
        <select style={s.filterSelect} value={sortKey} onChange={e => setSortKey(e.target.value)}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th} onClick={() => setSortKey(k => k === 'date-desc' ? 'date-asc' : 'date-desc')}>
                Date <ArrowUpDown size={11} style={{ opacity: 0.5, display: 'inline', marginLeft: 3 }} />
              </th>
              <th style={s.th}>Description</th>
              <th style={s.th}>Category</th>
              <th style={s.th}>Type</th>
              <th style={{ ...s.th, textAlign: 'right' }} onClick={() => setSortKey(k => k === 'amount-desc' ? 'amount-asc' : 'amount-desc')}>
                Amount <ArrowUpDown size={11} style={{ opacity: 0.5, display: 'inline', marginLeft: 3 }} />
              </th>
              {state.role === 'admin' && <th style={s.th}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {txns.length === 0 ? (
              <tr><td colSpan={6}><div style={s.noData}>No transactions match your filters.</div></td></tr>
            ) : txns.map((t, i) => (
              <tr
                key={t.id}
                style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ ...s.td, color: 'var(--text2)' }}>{formatDate(t.date)}</td>
                <td style={s.td}>{t.desc}</td>
                <td style={s.td}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: CAT_COLORS[t.cat] || '#888', flexShrink: 0 }} />
                    {t.cat}
                  </div>
                </td>
                <td style={s.td}><span style={s.badge(t.type)}>{t.type}</span></td>
                <td style={{ ...s.td, textAlign: 'right', ...s.amt(t.type) }}>
                  {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                </td>
                {state.role === 'admin' && (
                  <td style={s.td}>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button style={s.actionBtn(false)} onClick={() => onEdit(t)}>Edit</button>
                      <button style={s.actionBtn(true)}  onClick={() => handleDelete(t.id)}>Delete</button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
