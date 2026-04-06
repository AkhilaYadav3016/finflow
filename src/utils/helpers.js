// src/utils/helpers.js

export const fmt = (n) =>
  '₹' + Math.abs(n).toLocaleString('en-IN');

export const fmtN = (n) =>
  n.toLocaleString('en-IN');

export const today = () =>
  new Date().toISOString().split('T')[0];

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

export const getFilteredByPeriod = (txns, months) => {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - months);
  return txns.filter((t) => new Date(t.date) >= cutoff);
};

export const groupByMonth = (txns) => {
  const m = {};
  txns.forEach((t) => {
    const key = t.date.slice(0, 7);
    if (!m[key]) m[key] = { income: 0, expense: 0 };
    if (t.type === 'income') m[key].income += t.amount;
    else m[key].expense += t.amount;
  });
  return m;
};

export const groupByCategory = (txns) => {
  const c = {};
  txns
    .filter((t) => t.type === 'expense')
    .forEach((t) => { c[t.cat] = (c[t.cat] || 0) + t.amount; });
  return c;
};

export const monthLabel = (key) =>
  new Date(key + '-01').toLocaleString('en', { month: 'short', year: '2-digit' });

export const exportCSV = (transactions) => {
  const csv = ['Date,Description,Category,Type,Amount']
    .concat(transactions.map((t) => `${t.date},"${t.desc}",${t.cat},${t.type},${t.amount}`))
    .join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'finflow-export.csv';
  a.click();
};
