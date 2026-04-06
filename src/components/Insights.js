// src/components/Insights.js
import { useApp } from '../context/AppContext';
import { getFilteredByPeriod, groupByCategory, groupByMonth, fmt } from '../utils/helpers';
import { CAT_COLORS } from '../data/seedData';
import { StackedCategoryChart } from './Charts';

const s = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 28 },
  card: {
    background: 'var(--bg2)', border: '1px solid var(--border)',
    borderRadius: 14, padding: 22,
    animation: 'fadeIn 0.4s ease both',
  },
  label: { fontSize: 11, letterSpacing: 0.8, textTransform: 'uppercase', color: 'var(--text2)', marginBottom: 14 },
  highlight: { fontSize: 15, fontWeight: 500, color: 'var(--text)', marginBottom: 6 },
  note: { fontSize: 12, color: 'var(--text2)' },
  pbWrap: { marginTop: 14 },
  pbRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 },
  pbLabel: { fontSize: 12, color: 'var(--text2)', minWidth: 90, whiteSpace: 'nowrap' },
  pbTrack: { flex: 1, height: 6, background: 'var(--bg4)', borderRadius: 3, overflow: 'hidden' },
  pbVal: { fontSize: 12, color: 'var(--text2)', minWidth: 50, textAlign: 'right' },
};

function ProgressBar({ label, value, max, color, note }) {
  const pct = max ? Math.min(Math.round(value / max * 100), 100) : 0;
  return (
    <div style={s.pbRow}>
      <span style={s.pbLabel}>{label}</span>
      <div style={s.pbTrack}>
        <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 3, transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)' }} />
      </div>
      <span style={s.pbVal}>{note}</span>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const txns    = getFilteredByPeriod(state.transactions, state.period);
  const catData = groupByCategory(txns);
  const cats    = Object.entries(catData).sort((a, b) => b[1] - a[1]);
  const totalExp = cats.reduce((s, [, v]) => s + v, 0);
  const income   = txns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const [topCat, topVal] = cats[0] || ['—', 0];

  // Monthly comparison
  const monthly = groupByMonth(txns);
  const months  = Object.keys(monthly).sort();
  const last2   = months.slice(-2);
  let monthCompareTitle = '—', monthCompareNote = '—';
  if (last2.length === 2) {
    const [prev, curr] = last2;
    const prevExp = monthly[prev].expense, currExp = monthly[curr].expense;
    const diff = currExp - prevExp, pct = Math.round(Math.abs(diff) / prevExp * 100);
    const currLabel = new Date(curr + '-01').toLocaleString('en', { month: 'long' });
    const prevLabel = new Date(prev + '-01').toLocaleString('en', { month: 'long' });
    monthCompareTitle = diff > 0 ? `↑ ${pct}% more than ${prevLabel}` : `↓ ${pct}% less than ${prevLabel}`;
    monthCompareNote  = `${currLabel}: ${fmt(currExp)} vs ${prevLabel}: ${fmt(prevExp)}`;
  }

  const maxInc = Math.max(...months.map(m => monthly[m].income), 1);
  const maxExp = Math.max(...months.map(m => monthly[m].expense), 1);

  // Health metrics
  const savingsRate = income ? Math.round(((income - totalExp) / income) * 100) : 0;
  const rentRatio   = income ? Math.round((catData['Rent'] || 0) / income * 100) : 0;
  const foodRatio   = income ? Math.round((catData['Food & Dining'] || 0) / income * 100) : 0;
  const healthTitle = savingsRate > 30 ? 'Excellent — Keep it up!' : savingsRate > 15 ? 'Good — Room to grow' : 'Needs attention';

  // Observations
  const obs = [];
  if (savingsRate > 30) obs.push({ e: '🎉', t: `Outstanding savings rate of ${savingsRate}% — well above the 20% benchmark.` });
  else if (savingsRate < 10) obs.push({ e: '⚠️', t: `Savings rate is only ${savingsRate}%. Try reducing discretionary spending.` });
  if (rentRatio > 30) obs.push({ e: '🏠', t: `Rent is ${rentRatio}% of income — experts recommend keeping it under 30%.` });
  if ((catData['Entertainment'] || 0) > 10000) obs.push({ e: '🎬', t: `Entertainment spend of ${fmt(catData['Entertainment'])} — consider a budget limit.` });
  if ((catData['Healthcare'] || 0) > 0) obs.push({ e: '💊', t: `Healthcare expenses of ${fmt(catData['Healthcare'])} — ensure you have medical insurance.` });
  if ((catData['Education'] || 0) > 0) obs.push({ e: '📚', t: `You invested ${fmt(catData['Education'])} in education — a great long-term move.` });
  if (!obs.length) obs.push({ e: '✅', t: 'Your finances look balanced. Keep monitoring regularly.' });

  return (
    <div>
      <div style={s.grid}>
        {/* Top Category */}
        <div style={s.card}>
          <div style={s.label}>Top Spending Category</div>
          <div style={s.highlight}>{topCat}</div>
          <div style={s.note}>{fmt(topVal)} of total ({totalExp ? Math.round(topVal / totalExp * 100) : 0}%)</div>
          <div style={s.pbWrap}>
            {cats.slice(0, 5).map(([cat, val]) => (
              <ProgressBar key={cat} label={cat} value={val} max={cats[0][1]}
                color={CAT_COLORS[cat] || '#888'} note={fmt(val)} />
            ))}
          </div>
        </div>

        {/* Monthly Comparison */}
        <div style={s.card}>
          <div style={s.label}>Monthly Comparison</div>
          <div style={s.highlight}>{monthCompareTitle}</div>
          <div style={s.note}>{monthCompareNote}</div>
          <div style={{ marginTop: 14 }}>
            {months.map(m => {
              const lbl = new Date(m + '-01').toLocaleString('en', { month: 'short' });
              const inc = monthly[m].income, exp = monthly[m].expense;
              return (
                <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--text2)', minWidth: 30 }}>{lbl}</span>
                  <div style={{ flex: 1, background: 'var(--bg4)', borderRadius: 4, overflow: 'hidden', height: 14 }}>
                    <div style={{ height: '50%', width: `${Math.round(inc / maxInc * 100)}%`, background: 'rgba(45,212,160,0.7)', transition: 'width 0.6s' }} />
                    <div style={{ height: '50%', width: `${Math.round(exp / maxExp * 100)}%`, background: 'rgba(240,79,94,0.7)', transition: 'width 0.6s' }} />
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text2)', minWidth: 70, textAlign: 'right' }}>
                    {fmt(inc - exp)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Financial Health */}
        <div style={s.card}>
          <div style={s.label}>Financial Health</div>
          <div style={s.highlight}>{healthTitle}</div>
          <div style={s.note}>Saving {savingsRate}% of income this period.</div>
          <div style={s.pbWrap}>
            <ProgressBar label="Savings Rate" value={savingsRate} max={100} color="#2dd4a0" note={`${savingsRate}%`} />
            <ProgressBar label="Rent / Income" value={rentRatio}   max={100} color="#f04f5e" note={`${rentRatio}%`} />
            <ProgressBar label="Food / Income" value={foodRatio}   max={100} color="#f5a623" note={`${foodRatio}%`} />
          </div>
        </div>

        {/* Observations */}
        <div style={s.card}>
          <div style={s.label}>Recent Observations</div>
          <div style={{ marginTop: 8 }}>
            {obs.map((o, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 12, fontSize: 13, color: 'var(--text2)', alignItems: 'flex-start' }}>
                <span style={{ fontSize: 16, lineHeight: 1.4 }}>{o.e}</span>
                <span style={{ lineHeight: 1.6 }}>{o.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <StackedCategoryChart />
    </div>
  );
}
