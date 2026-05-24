import { useEffect, useState } from 'react';
import { fetchDashboard } from '../services/api';

function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard().then((data) => {
      setSummary(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="container"><div className="card">Loading dashboard...</div></div>;
  }

  if (!summary) {
    return <div className="container"><div className="card">Unable to load dashboard summary.</div></div>;
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="page-title">Restaurant Analytics</h1>
      </div>
      <div className="grid grid-3">
        <div className="card"><h3>Active Reservations</h3><p>{summary.reservationCount}</p></div>
        <div className="card"><h3>Active Orders</h3><p>{summary.activeOrders}</p></div>
        <div className="card"><h3>Total Revenue</h3><p>${summary.revenue.toFixed(2)}</p></div>
      </div>
      <div className="card section">
        <h3>Popular Dishes</h3>
        <ul>
          {summary.popularItems.map((item) => (
            <li key={item.name}>{item.name} — {item.quantity} sold</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DashboardPage;
