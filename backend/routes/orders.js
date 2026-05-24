import express from 'express';
const router = express.Router();

router.post('/', async (req, res) => {
  const db = req.app.locals.db;
  const { table_id, waiter_name, items, reservation_id } = req.body;

  if (!table_id || !waiter_name || !Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: 'Missing order information or items.' });
  }

  const menuIds = items.map((item) => item.menu_item_id);
  const menuItems = await db.all(
    `SELECT id, price FROM menu_items WHERE id IN (${menuIds.map(() => '?').join(',')})`,
    menuIds
  );

  const prices = menuItems.reduce((map, item) => ({ ...map, [item.id]: item.price }), {});
  let total = 0;

  for (const item of items) {
    const price = prices[item.menu_item_id];
    if (!price) {
      return res.status(400).json({ error: `Menu item ${item.menu_item_id} not found.` });
    }
    total += price * item.quantity;
  }

  const result = await db.run(
    `INSERT INTO orders (reservation_id, table_id, waiter_name, status, total_amount)
     VALUES (?, ?, ?, 'Pending', ?)`,
    [reservation_id || null, table_id, waiter_name, total]
  );

  const orderId = result.lastID;
  const stmt = await db.prepare(`INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)`);
  for (const item of items) {
    await stmt.run(orderId, item.menu_item_id, item.quantity, prices[item.menu_item_id]);
  }
  await stmt.finalize();

  const order = await db.get('SELECT * FROM orders WHERE id = ?', [orderId]);
  res.status(201).json(order);
});

router.get('/:id', async (req, res) => {
  const db = req.app.locals.db;
  const order = await db.get(`
    SELECT o.*, t.number AS table_number, r.customer_name AS customer_name
    FROM orders o
    LEFT JOIN tables t ON o.table_id = t.id
    LEFT JOIN reservations r ON o.reservation_id = r.id
    WHERE o.id = ?
  `, [req.params.id]);

  if (!order) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  const items = await db.all(
    `SELECT oi.*, m.name AS item_name FROM order_items oi JOIN menu_items m ON oi.menu_item_id = m.id WHERE oi.order_id = ?`,
    [req.params.id]
  );

  res.json({ ...order, items });
});

router.put('/:id/status', async (req, res) => {
  const db = req.app.locals.db;
  const { status } = req.body;
  const existing = await db.get('SELECT * FROM orders WHERE id = ?', [req.params.id]);

  if (!existing) {
    return res.status(404).json({ error: 'Order not found.' });
  }
  if (existing.status === 'Completed') {
    return res.status(400).json({ error: 'Completed orders cannot be modified.' });
  }
  if (!['Pending', 'Preparing', 'Served', 'Completed', 'Cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status.' });
  }

  await db.run('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
  const order = await db.get('SELECT * FROM orders WHERE id = ?', [req.params.id]);
  res.json(order);
});

router.get('/', async (req, res) => {
  const db = req.app.locals.db;
  const rows = await db.all(`
    SELECT o.*, t.number AS table_number FROM orders o
    JOIN tables t ON o.table_id = t.id
    ORDER BY o.created_at DESC
  `);
  res.json(rows);
});

export default router;
