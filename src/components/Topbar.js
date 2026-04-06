// src/components/Topbar.js
import { Moon, Sun, Plus, Download, Menu } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { exportCSV } from '../utils/helpers';

const PAGE_META = {
  dashboard:    { title: 'Dashboard',    sub: 'Your financial overview' },
  transactions: { title: 'Transactions', sub: 'All your financial activity' },
  insights:     { title: 'Insights',     sub: 'Patterns & observations' },
};

const s = {
  topbar: {
    background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
    padding: '0 28px', height: 64, display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50,
  },
  left: { display: 'flex', alignItems: 'center', gap: 16 },
  title: { fontSize: 18, fontWeight: 500, color: 'var(--text)' },
  sub:   { fontSize: 13, color: 'var(--text2)' },
  right: { display: 'flex', alignItems: 'center', gap: 10 },
  periodSelect: {
    background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text)',
    padding: '7px 12px', borderRadius: 8, fontSize: 13,
    fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', outline: 'none',
  },
  iconBtn: {
    width: 36, height: 36, borderRadius: 8, background: 'var(--bg3)',
    border: '1px solid var(--border2)', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--text2)', transition: 'all 0.2s',
  },
  btnPrimary: {
    display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 16px',
    borderRadius: 8, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', border: 'none', fontWeight: 500,
    background: 'var(--accent)', color: '#fff', transition: 'all 0.2s',
  },
  btnGhost: {
    display: 'inline-flex', alignItems: 'center', gap: 7, padding: '8px 16px',
    borderRadius: 8, fontSize: 13, fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer', fontWeight: 500,
    background: 'var(--bg3)', color: 'var(--text)', border: '1px solid var(--border2)',
    transition: 'all 0.2s',
  },
  hamburger: {
    background: 'none', border: 'none', color: 'var(--text)',
    cursor: 'pointer', padding: 4, display: 'none',
  },
};

export default function Topbar({ onAddClick, onMenuClick }) {
  const { state, dispatch } = useApp();
  const dark = state.theme === 'dark';
  const meta = PAGE_META[state.page];

  return (
    <header style={s.topbar}>
      <div style={s.left}>
        <button style={s.hamburger} onClick={onMenuClick}>
          <Menu size={22} />
        </button>
        <div>
          <div style={s.title}>{meta.title}</div>
          <div style={s.sub}>{meta.sub}</div>
        </div>
      </div>

      <div style={s.right}>
        <select
          style={s.periodSelect}
          value={state.period}
          onChange={e => dispatch({ type: 'SET_PERIOD', period: Number(e.target.value) })}
        >
          <option value={3}>Last 3 months</option>
          <option value={6}>Last 6 months</option>
          <option value={12}>Last 12 months</option>
        </select>

        <button
          style={s.iconBtn}
          title={dark ? 'Switch to light' : 'Switch to dark'}
          onClick={() => dispatch({ type: 'SET_THEME', theme: dark ? 'light' : 'dark' })}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {state.role === 'admin' && (
          <button style={s.btnPrimary} onClick={onAddClick}>
            <Plus size={14} />
            Add Transaction
          </button>
        )}

        <button style={s.btnGhost} onClick={() => exportCSV(state.transactions)}>
          <Download size={14} />
          Export
        </button>
      </div>
    </header>
  );
}
