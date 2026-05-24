import express from 'express';
const router = express.Router();

function parseDate(dateString) {
  return new Date(dateString);
}

router.post('/', async (req, res) => {
  const db = req.app.locals.db;
  const { customer_name, customer_phone, table_id, reservation_time, guest_count, duration_minutes = 120 } = req.body;

  if (!customer_name || !table_id || !reservation_time || !guest_count) {
    return res.status(400).json({ error: 'Missing required reservation fields.' });
  }

  const requestedStart = parseDate(reservation_time);
  const requestedEnd = new Date(requestedStart.getTime() + duration_minutes * 60000);

  const existing = await db.all(
    `SELECT * FROM reservations WHERE table_id = ? AND status != 'Cancelled'`,
    [table_id]
  );

  const conflict = existing.find((reservation) => {
    const start = parseDate(reservation.reservation_time);
    const end = new Date(start.getTime() + reservation.duration_minutes * 60000);
    return requestedStart < end && start < requestedEnd;
  });

  if (conflict) {
    return res.status(409).json({ error: 'Table is already reserved for the selected time.' });
  }

  const result = await db.run(
    `INSERT INTO reservations (customer_name, customer_phone, table_id, reservation_time, guest_count, duration_minutes, status)
     VALUES (?, ?, ?, ?, ?, ?, 'Pending')`,
    [customer_name, customer_phone, table_id, reservation_time, guest_count, duration_minutes]
  );

  const reservation = await db.get('SELECT * FROM reservations WHERE id = ?', [result.lastID]);
  res.status(201).json(reservation);
});

router.get('/', async (req, res) => {
  const db = req.app.locals.db;
  const { customer_name, table_number, date, status } = req.query;

  let query = `SELECT r.*, t.number AS table_number FROM reservations r JOIN tables t ON r.table_id = t.id WHERE 1=1`;
  const params = [];

  if (customer_name) {
    query += ' AND LOWER(r.customer_name) LIKE ?';
    params.push(`%${customer_name.toLowerCase()}%`);
  }
  if (table_number) {
    query += ' AND t.number = ?';
    params.push(table_number);
  }
  if (date) {
    query += ' AND DATE(r.reservation_time) = DATE(?)';
    params.push(date);
  }
  if (status) {
    query += ' AND r.status = ?';
    params.push(status);
  }

  query += ' ORDER BY r.reservation_time ASC';
  const rows = await db.all(query, params);
  res.json(rows);
});

export default router;
