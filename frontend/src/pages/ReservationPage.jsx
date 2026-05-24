import { useEffect, useState } from 'react';
import { fetchTables, fetchReservations, createReservation } from '../services/api';
import FormInput from '../components/FormInput';
import StatusBadge from '../components/StatusBadge';

function ReservationPage() {
  const [tables, setTables] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [form, setForm] = useState({ customer_name: '', customer_phone: '', table_id: '', reservation_time: '', guest_count: 2 });
  const [filter, setFilter] = useState({ customer_name: '', table_number: '', date: '', status: '' });
  const [message, setMessage] = useState('');

  const loadReservations = () => {
    return fetchReservations(filter).then(setReservations).catch(() => setReservations([]));
  };

  useEffect(() => {
    fetchTables().then(setTables);
    loadReservations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await createReservation(form);
      setMessage('Reservation created successfully.');
      setForm({ customer_name: '', customer_phone: '', table_id: '', reservation_time: '', guest_count: 2 });
      loadReservations();
    } catch (error) {
      setMessage(error.response?.data?.error || 'Failed to create reservation.');
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="page-title">Table Reservations</h1>
          <p style={{ color: '#5a6173' }}>Create new bookings and monitor reservation status.</p>
        </div>
      </div>

      <div className="card section">
        <h2>New Reservation</h2>
        <form onSubmit={handleSubmit} className="form-row">
          <FormInput label="Customer Name">
            <input value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} required />
          </FormInput>
          <FormInput label="Phone">
            <input value={form.customer_phone} onChange={(e) => setForm({ ...form, customer_phone: e.target.value })} />
          </FormInput>
          <FormInput label="Table">
            <select value={form.table_id} onChange={(e) => setForm({ ...form, table_id: e.target.value })} required>
              <option value="">Select table</option>
              {tables.map((table) => (
                <option key={table.id} value={table.id}>Table {table.number} • seats {table.seats}</option>
              ))}
            </select>
          </FormInput>
          <FormInput label="Date & Time">
            <input type="datetime-local" value={form.reservation_time} onChange={(e) => setForm({ ...form, reservation_time: e.target.value })} required />
          </FormInput>
          <FormInput label="Guests">
            <input type="number" min="1" value={form.guest_count} onChange={(e) => setForm({ ...form, guest_count: Number(e.target.value) })} required />
          </FormInput>
          <button type="submit">Create Reservation</button>
        </form>
        {message && <p className="message-box">{message}</p>}
      </div>

      <div className="card section">
        <h2>Reservation History</h2>
        <div className="form-row">
          <input placeholder="Search customer" value={filter.customer_name} onChange={(e) => setFilter({ ...filter, customer_name: e.target.value })} />
          <input placeholder="Table number" value={filter.table_number} onChange={(e) => setFilter({ ...filter, table_number: e.target.value })} />
          <input type="date" value={filter.date} onChange={(e) => setFilter({ ...filter, date: e.target.value })} />
          <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
            <option value="">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <button type="button" onClick={loadReservations}>Filter</button>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Table</th>
                <th>Time</th>
                <th>Guests</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.length ? reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>{reservation.customer_name}</td>
                  <td>{reservation.table_number}</td>
                  <td>{new Date(reservation.reservation_time).toLocaleString()}</td>
                  <td>{reservation.guest_count}</td>
                  <td><StatusBadge status={reservation.status} /></td>
                </tr>
              )) : (
                <tr><td colSpan="5">No reservations found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReservationPage;
