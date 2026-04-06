// src/components/Sidebar.js
import { LayoutDashboard, List, Zap, Star, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV = [
  { id: 'dashboard',    label: 'Dashboard',    Icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', Icon: List },
  { id: 'insights',     label: 'Insights',     Icon: Zap },
];

const styles = {
  sidebar: {
    width: 240, background: 'var(--bg2)', borderRight: '1px solid var(--border)',
    display: 'flex', flexDirection: 'column', position: 'fixed',
    height: '100vh', zIndex: 100, overflowY: 'auto',
  },
  logo: {
    padding: '28px 24px 20px', borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', gap: 10,
  },
  logoIcon: {
    width: 34, height: 34, borderRadius: 10, flexShrink: 0,
    background: 'linear-gradient(135deg, var(--accent), var(--pink))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  logoText: {
    fontFamily: "'DM Serif Display', serif", fontSize: 20,
    color: 'var(--text)', letterSpacing: -0.3,
  },
  logoSub: {
    fontSize: 10, color: 'var(--text2)', marginTop: 2,
    letterSpacing: 0.5, textTransform: 'uppercase',
  },
  nav: { padding: '16px 12px', flex: 1 },
  navSection: { marginBottom: 24 },
  navLabel: {
    fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase',
    color: 'var(--text2)', padding: '0 12px', marginBottom: 8, opacity: 0.7,
  },
  navItem: (active) => ({
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '10px 12px', borderRadius: 8, cursor: 'pointer',
    color: active ? 'var(--accent)' : 'var(--text2)', fontSize: 14, fontWeight: 400,
    background: active ? 'rgba(124,107,250,0.12)' : 'transparent',
    marginBottom: 2, border: 'none', width: '100%', textAlign: 'left',
    transition: 'all 0.2s',
  }),
  badge: {
    marginLeft: 'auto', background: 'var(--accent)', color: '#fff',
    fontSize: 10, padding: '2px 7px', borderRadius: 20, fontWeight: 600,
  },
  footer: { padding: '16px 12px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 },
  themeWrap: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 4px',
  },
  themeLabel: { fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 6 },
  toggleTrack: (dark) => ({
    width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
    background: dark ? 'rgba(124,107,250,0.2)' : 'var(--bg4)',
    border: '1px solid var(--border2)', position: 'relative',
    display: 'flex', alignItems: 'center', padding: '0 3px',
    transition: 'background 0.3s',
  }),
  toggleThumb: (dark) => ({
    width: 16, height: 16, borderRadius: '50%', background: 'var(--accent)',
    transform: dark ? 'translateX(20px)' : 'translateX(0)',
    transition: 'transform 0.3s', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: 9,
  }),
  roleSwitcher: { background: 'var(--bg3)', borderRadius: 8, padding: 12 },
  roleLabel: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--text2)', marginBottom: 8 },
  roleSelect: {
    width: '100%', background: 'var(--bg4)', border: '1px solid var(--border2)',
    color: 'var(--text)', padding: '8px 10px', borderRadius: 6,
    fontSize: 13, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', outline: 'none',
  },
  roleBadge: (role) => ({
    marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 5,
    fontSize: 11, padding: '4px 10px', borderRadius: 20, fontWeight: 500,
    background: role === 'admin' ? 'rgba(124,107,250,0.15)' : 'rgba(56,185,204,0.15)',
    color: role === 'admin' ? 'var(--accent)' : 'var(--teal)',
  }),
};

export default function Sidebar({ txnCount }) {
  const { state, dispatch } = useApp();
  const dark = state.theme === 'dark';

  return (
    <aside style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo}>
        <div style={styles.logoIcon}>
          <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="1.5" fill="none"/>
          </svg>
        </div>
        <div>
          <div style={styles.logoText}>FinFlow</div>
          <div style={styles.logoSub}>Dashboard</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.navSection}>
          <div style={styles.navLabel}>Overview</div>
          {NAV.map(({ id, label, Icon }) => (
            <button
              key={id}
              style={styles.navItem(state.page === id)}
              onClick={() => dispatch({ type: 'SET_PAGE', page: id })}
              onMouseEnter={e => { if (state.page !== id) { e.currentTarget.style.background = 'var(--bg3)'; e.currentTarget.style.color = 'var(--text)'; }}}
              onMouseLeave={e => { if (state.page !== id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; }}}
            >
              <Icon size={17} />
              {label}
              {id === 'transactions' && (
                <span style={styles.badge}>{txnCount}</span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div style={styles.footer}>
        {/* Theme Toggle */}
        <div style={styles.themeWrap}>
          <span style={styles.themeLabel}>
            <span>{dark ? '🌙' : '☀️'}</span>
            <span>{dark ? 'Dark Mode' : 'Light Mode'}</span>
          </span>
          <div
            style={styles.toggleTrack(dark)}
            onClick={() => dispatch({ type: 'SET_THEME', theme: dark ? 'light' : 'dark' })}
          >
            <div style={styles.toggleThumb(dark)} />
          </div>
        </div>

        {/* Role Switcher */}
        <div style={styles.roleSwitcher}>
          <div style={styles.roleLabel}>Current Role</div>
          <select
            style={styles.roleSelect}
            value={state.role}
            onChange={e => dispatch({ type: 'SET_ROLE', role: e.target.value })}
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <div style={styles.roleBadge(state.role)}>
            {state.role === 'admin'
              ? <><Star size={10} /> Admin Access</>
              : <><Eye size={10} /> View Only</>}
          </div>
        </div>
      </div>
    </aside>
  );
}
