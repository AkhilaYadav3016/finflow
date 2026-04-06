// src/components/Dashboard.js
import SummaryCards from './SummaryCards';
import { TrendChart, SpendingDonut, MonthlyBarChart } from './Charts';

export default function Dashboard() {
  return (
    <div>
      <SummaryCards />
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: 16, marginBottom: 28,
      }}>
        <TrendChart />
        <SpendingDonut />
      </div>
      <MonthlyBarChart />
    </div>
  );
}
