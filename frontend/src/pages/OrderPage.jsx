import { useEffect, useMemo, useState } from 'react';
import { fetchMenuItems, fetchTables, createOrder } from '../services/api';
import FormInput from '../components/FormInput';

function OrderPage({ user }) {
  const [tables, setTables] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [form, setForm] = useState({ table_id: '', waiter_name: user?.name || '', items: [] });
  const [message, setMessage] = useState('');

  useEffect(() => {
    setForm((current) => ({ ...current, waiter_name: user?.name || '' }));
  }, [user]);

  useEffect(() => {
    fetchTables().then(setTables);
    fetchMenuItems().then(setMenuItems);
  }, []);

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { menu_item_id: '', quantity: 1 }] });
  };

  const updateItem = (index, change) => {
    const items = [...form.items];
    items[index] = { ...items[index], ...change };
    setForm({ ...form, items });
  };

  const removeItem = (index) => {
    const items = form.items.filter((_, idx) => idx !== index);
    setForm({ ...form, items });
  };

  const menuItemsById = useMemo(() => Object.fromEntries(menuItems.map((item) => [item.id, item])), [menuItems]);

  const total = form.items.reduce((sum, item) => {
    const price = menuItemsById[item.menu_item_id]?.price || 0;
    return sum + price * item.quantity;
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!form.table_id || !form.waiter_name || form.items.length === 0) {
      setMessage('Complete order form before placing order.');
      return;
    }
    try {
      await createOrder(form);
      setMessage('Order created successfully.');
      setForm({ table_id: '', waiter_name: '', items: [] });
    } catch (error) {
      setMessage(error.response?.data?.error || 'Unable to create order.');
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="page-title">Create Dine-in Order</h1>
          <p style={{ color: '#5a6173' }}>Waiter workflow for placing customer orders.</p>
        </div>
      </div>
      <div className="card section">
        <form onSubmit={handleSubmit} className="form-row">
          <FormInput label="Table">
            <select value={form.table_id} onChange={(e) => setForm({ ...form, table_id: e.target.value })} required>
              <option value="">Select table</option>
              {tables.map((table) => (
                <option key={table.id} value={table.id}>Table {table.number} • seats {table.seats}</option>
              ))}
            </select>
          </FormInput>
          <FormInput label="Waiter Name">
            <input value={form.waiter_name} onChange={(e) => setForm({ ...form, waiter_name: e.target.value })} placeholder={user?.role === 'Waiter' ? 'Waiter name' : 'Enter waiter name'} required />
          </FormInput>
          <div className="input-group">
            <label>Items</label>
            {form.items.map((item, index) => (
              <div key={index} style={{ display: 'grid', gap: 8, marginBottom: 8, padding: 12, border: '1px solid #e8eef8', borderRadius: 10 }}>
                <select value={item.menu_item_id} onChange={(e) => updateItem(index, { menu_item_id: Number(e.target.value) })} required>
                  <option value="">Choose menu item</option>
                  {menuItems.map((menu) => (
                    <option key={menu.id} value={menu.id}>{menu.name} — ${menu.price.toFixed(2)}</option>
                  ))}
                </select>
                <input type="number" min="1" value={item.quantity} onChange={(e) => updateItem(index, { quantity: Number(e.target.value) })} />
                <button type="button" className="secondary" onClick={() => removeItem(index)}>Remove item</button>
              </div>
            ))}
            <button type="button" onClick={addItem}>Add order item</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <div>
              <strong>Total</strong>
              <div>${total.toFixed(2)}</div>
            </div>
            <button type="submit">Place Order</button>
          </div>
        </form>
        {message && <p className="message-box">{message}</p>}
      </div>
    </div>
  );
}

export default OrderPage;
