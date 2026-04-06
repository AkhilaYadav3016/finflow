// src/components/SummaryCards.js
import { useApp } from '../context/AppContext';
import { getFilteredByPeriod, fmt } from '../utils/helpers';

const cardDefs = [
  {
    id: 'balance', label: 'Total Balance', icon: '💰',
    accentFrom: 'var(--accent)', accentTo: 'var(--pink)',
    getValue: (income, expense) => income - expense,
    getChange: (_, __, savings) => 'net for period',
    isUp: (v) => v >= 0,
  },
  {
    id: 'income', label: 'Total Income', icon: '📈',
    accentFrom: 'var(--green)', accentTo: 'var(--teal)',
    getValue: (income) => income,
    getChange: () => 'total earned',
    isUp: () => true,
  },
  {
    id: 'expense', label: 'Total Expenses', icon: '📉',
    accentFrom: 'var(--red)', accentTo: 'var(--amber)',
    getValue: (_, expense) => expense,
    getChange: () => 'total spent',
    isUp: () => false,
  },
  {
    id: 'savings', label: 'Savings Rate', icon: '🎯',
    accentFrom: 'var(--amber)', accentTo: 'var(--accent)',
    getValue: (income, expense) => income ? Math.round(((income - expense) / income) * 100) : 0,
    getChange: (_, __, savings) => savings > 30 ? 'great rate!' : savings > 15 ? 'on track' : 'needs improvement',
    isUp: (v) => v >= 15,
    isPercent: true,
  },
];

const s = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 16, marginBottom: 28,
  },
  card: {
    background: 'var(--bg2)', border: '1px solid var(--border)',
    borderRadius: 14, padding: '20px 22px', position: 'relative',
    overflow: 'hidden', cursor: 'default',
    transition: 'border-color 0.2s, transform 0.2s, background 0.3s',
    animation: 'fadeIn 0.4s ease both',
  },
  label: {
    fontSize: 11, letterSpacing: 0.8, textTransform: 'uppercase',
    color: 'var(--text2)', marginBottom: 10,
  },
  value: {
    fontSize: 26, fontWeight: 600, color: 'var(--text)',
    letterSpacing: -0.5, marginBottom: 6,
  },
  change: (up) => ({
    fontSize: 12, display: 'flex', alignItems: 'center', gap: 5,
    color: up ? 'var(--green)' : 'var(--red)',
  }),
  bigIcon: {
    position: 'absolute', right: 18, top: '50%',
    transform: 'translateY(-50%)', opacity: 0.12, fontSize: 40,
    pointerEvents: 'none',
  },
};

export default function SummaryCards() {
  const { state } = useApp();
  const txns   = getFilteredByPeriod(state.transactions, state.period);
  const income  = txns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = txns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const savings = income ? Math.round(((income - expense) / income) * 100) : 0;

  return (
    <>
      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .summary-card:hover { border-color: var(--border2) !important; transform: translateY(-2px) !important; }
      `}</style>
      <div style={s.grid}>
        {cardDefs.map(({ id, label, icon, accentFrom, accentTo, getValue, getChange, isUp, isPercent }, i) => {
          const raw  = getValue(income, expense, savings);
          const up   = isUp(raw);
          const disp = isPercent ? `${raw}%` : fmt(raw);
          const change = getChange(income, expense, savings);
          return (
            <div
              key={id}
              className="summary-card"
              style={{ ...s.card, animationDelay: `${i * 0.05}s` }}
            >
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${accentFrom}, ${accentTo})`,
              }} />
              <div style={s.label}>{label}</div>
              <div style={s.value}>{disp}</div>
              <div style={s.change(up)}>
                {up
                  ? <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6" strokeWidth="2.5" strokeLinecap="round"/></svg>
                  : <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" strokeWidth="2.5" strokeLinecap="round"/></svg>
                }
                {change}
              </div>
              <div style={s.bigIcon}>{icon}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}
