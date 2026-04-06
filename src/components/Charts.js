// src/components/Charts.js
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getFilteredByPeriod, groupByMonth, groupByCategory, fmtN, fmt } from '../utils/helpers';
import { CAT_COLORS } from '../data/seedData';

const chartCard = {
  background: 'var(--bg2)', border: '1px solid var(--border)',
  borderRadius: 14, padding: '20px 22px',
  animation: 'fadeIn 0.4s ease 0.25s both',
};
const chartTitle = { fontSize: 14, fontWeight: 500, color: 'var(--text)', marginBottom: 4 };
const chartSub   = { fontSize: 12, color: 'var(--text2)', marginBottom: 16 };

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: isDark ? '#1e1e28' : '#fff',
      border: `1px solid ${isDark ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.12)'}`,
      borderRadius: 8, padding: '10px 14px', fontSize: 12,
    }}>
      <div style={{ color: isDark ? '#9998b0' : '#6b6880', marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: ₹{fmtN(Math.round(p.value))}
        </div>
      ))}
    </div>
  );
};

export function TrendChart() {
  const { state } = useApp();
  const dark = state.theme === 'dark';
  const txns = getFilteredByPeriod(state.transactions, state.period);
  const monthly = groupByMonth(txns);
  const data = Object.keys(monthly).sort().map(m => ({
    month: new Date(m + '-01').toLocaleString('en', { month: 'short', year: '2-digit' }),
    Income:  monthly[m].income,
    Expenses: monthly[m].expense,
  }));

  return (
    <div style={chartCard}>
      <div style={chartTitle}>Balance Trend</div>
      <div style={chartSub}>Income vs Expenses over time</div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <CartesianGrid stroke={dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'} strokeDasharray="4 4" />
          <XAxis dataKey="month" tick={{ fill: dark ? '#9998b0' : '#6b6880', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: dark ? '#9998b0' : '#6b6880', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => '₹' + fmtN(v)} width={70} />
          <Tooltip content={<CustomTooltip isDark={dark} />} />
          <Legend wrapperStyle={{ fontSize: 12, color: dark ? '#9998b0' : '#6b6880' }} />
          <Line type="monotone" dataKey="Income"   stroke="#2dd4a0" strokeWidth={2} dot={{ r: 4, fill: '#2dd4a0' }} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="Expenses" stroke="#f04f5e" strokeWidth={2} dot={{ r: 4, fill: '#f04f5e' }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpendingDonut() {
  const { state } = useApp();
  const dark = state.theme === 'dark';
  const txns = getFilteredByPeriod(state.transactions, state.period);
  const catData = groupByCategory(txns);
  const entries = Object.entries(catData).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((s, [, v]) => s + v, 0);
  const data = entries.map(([name, value]) => ({ name, value }));

  const CustomPieTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const { name, value } = payload[0];
    return (
      <div style={{
        background: dark ? '#1e1e28' : '#fff',
        border: `1px solid ${dark ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.12)'}`,
        borderRadius: 8, padding: '10px 14px', fontSize: 12,
      }}>
        <div style={{ color: dark ? '#9998b0' : '#6b6880' }}>{name}</div>
        <div style={{ color: CAT_COLORS[name] || '#888', fontWeight: 500 }}>
          {fmt(value)} ({Math.round(value / total * 100)}%)
        </div>
      </div>
    );
  };

  return (
    <div style={chartCard}>
      <div style={chartTitle}>Spending Breakdown</div>
      <div style={chartSub}>By category</div>
      <div style={{ position: 'relative' }}>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={65} outerRadius={95}
              dataKey="value" paddingAngle={2}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={CAT_COLORS[entry.name] || '#888'}
                  stroke={dark ? '#16161d' : '#fff'} strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip content={<CustomPieTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none',
        }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)' }}>{fmt(total)}</div>
          <div style={{ fontSize: 11, color: 'var(--text2)' }}>total spent</div>
        </div>
      </div>
      {/* Legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {entries.slice(0, 8).map(([cat]) => (
          <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text2)' }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: CAT_COLORS[cat] || '#888', flexShrink: 0 }} />
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MonthlyBarChart() {
  const { state } = useApp();
  const dark = state.theme === 'dark';
  const txns = getFilteredByPeriod(state.transactions, state.period);
  const monthly = groupByMonth(txns);
  const data = Object.keys(monthly).sort().map(m => ({
    month: new Date(m + '-01').toLocaleString('en', { month: 'short', year: '2-digit' }),
    NetFlow: monthly[m].income - monthly[m].expense,
  }));

  return (
    <div style={{ ...chartCard, marginBottom: 28 }}>
      <div style={chartTitle}>Monthly Net Flow</div>
      <div style={chartSub}>Net cash flow per month</div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barSize={28}>
          <CartesianGrid stroke={dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'} strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: dark ? '#9998b0' : '#6b6880', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: dark ? '#9998b0' : '#6b6880', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => '₹' + fmtN(v)} width={70} />
          <Tooltip content={<CustomTooltip isDark={dark} />} />
          <Bar dataKey="NetFlow" radius={[6, 6, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.NetFlow >= 0 ? 'rgba(45,212,160,0.8)' : 'rgba(240,79,94,0.8)'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StackedCategoryChart() {
  const { state } = useApp();
  const dark = state.theme === 'dark';
  const txns = getFilteredByPeriod(state.transactions, state.period);
  const monthly = groupByMonth(txns);
  const months  = Object.keys(monthly).sort();
  const cats    = [...new Set(txns.filter(t => t.type === 'expense').map(t => t.cat))];

  const data = months.map(m => {
    const obj = { month: new Date(m + '-01').toLocaleString('en', { month: 'short' }) };
    cats.forEach(cat => {
      obj[cat] = txns
        .filter(t => t.date.startsWith(m) && t.type === 'expense' && t.cat === cat)
        .reduce((s, t) => s + t.amount, 0);
    });
    return obj;
  });

  return (
    <div style={chartCard}>
      <div style={chartTitle}>Category Spending Over Months</div>
      <div style={chartSub}>Stacked expense view</div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} barSize={24}>
          <CartesianGrid stroke={dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'} strokeDasharray="4 4" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: dark ? '#9998b0' : '#6b6880', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: dark ? '#9998b0' : '#6b6880', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => '₹' + fmtN(v)} width={70} />
          <Tooltip content={<CustomTooltip isDark={dark} />} />
          <Legend wrapperStyle={{ fontSize: 11, color: dark ? '#9998b0' : '#6b6880' }} />
          {cats.map(cat => (
            <Bar key={cat} dataKey={cat} stackId="stack" fill={CAT_COLORS[cat] || '#888'} radius={[2, 2, 0, 0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
