import { useState } from 'react';
import { fetchOrderById } from '../services/api';
import StatusBadge from '../components/StatusBadge';

function BillingPage() {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setMessage('');
    setOrder(null);

    if (!orderId) return;
    try {
      const result = await fetchOrderById(orderId);
      setOrder(result);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Order not found.');
    }
  };

  const subtotal = order?.items.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="page-title">Billing & Invoice</h1>
          <p style={{ color: '#5a6173' }}>Search an order and generate itemized billing details.</p>
        </div>
      </div>
      <div className="card section">
        <form onSubmit={handleSearch} className="form-row">
          <input type="number" placeholder="Order ID" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
          <button type="submit">Find Order</button>
        </form>
        {message && <p className="message-box">{message}</p>}
      </div>

      {order && (
        <div className="card section">
          <h2>Invoice #{order.id}</h2>
          <p>Table {order.table_number} • Waiter: {order.waiter_name}</p>
          <p>Status: <StatusBadge status={order.status} /></p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.item_name}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="section" style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
            <div>Subtotal: ${subtotal.toFixed(2)}</div>
            <div>Tax (8%): ${tax.toFixed(2)}</div>
            <div><strong>Total: ${total.toFixed(2)}</strong></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BillingPage;
