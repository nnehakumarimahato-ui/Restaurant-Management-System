import { useEffect, useState } from 'react';
import { fetchOrders, updateOrderStatus } from '../services/api';
import StatusBadge from '../components/StatusBadge';

const allowedUpdates = {
  Pending: 'Preparing',
  Preparing: 'Served',
  Served: 'Completed',
};

function KitchenPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadOrders = () => {
    setLoading(true);
    fetchOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    }).catch(() => {
      setError('Unable to load orders.');
      setLoading(false);
    });
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const changeStatus = async (order) => {
    const nextStatus = allowedUpdates[order.status];
    if (!nextStatus) return;
    await updateOrderStatus(order.id, nextStatus);
    loadOrders();
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="page-title">Kitchen Orders</h1>
          <p style={{ color: '#5a6173' }}>Track preparation and update order statuses.</p>
        </div>
      </div>
      <div className="card section">
        {loading ? (
          <div>Loading orders...</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Table</th>
                  <th>Waiter</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.length ? orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.table_number}</td>
                    <td>{order.waiter_name}</td>
                    <td><StatusBadge status={order.status} /></td>
                    <td>${order.total_amount.toFixed(2)}</td>
                    <td>
                      {allowedUpdates[order.status] ? (
                        <button onClick={() => changeStatus(order)}>{allowedUpdates[order.status]}</button>
                      ) : 'No action'}
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan="6">No active orders available.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
        {error && <p className="message-box">{error}</p>}
      </div>
    </div>
  );
}

export default KitchenPage;
