import express from 'express';
const router = express.Router();

router.get('/', async (req, res) => {
  const db = req.app.locals.db;
  const items = await db.all('SELECT * FROM menu_items WHERE active = 1 ORDER BY category, name');
  res.json(items);
});

router.post('/', async (req, res) => {
  const db = req.app.locals.db;
  const { name, category, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({ error: 'Menu item name and price are required.' });
  }
  const result = await db.run(
    'INSERT INTO menu_items (name, category, price, active) VALUES (?, ?, ?, 1)',
    [name, category || 'Uncategorized', price]
  );
  const item = await db.get('SELECT * FROM menu_items WHERE id = ?', [result.lastID]);
  res.status(201).json(item);
});

export default router;
