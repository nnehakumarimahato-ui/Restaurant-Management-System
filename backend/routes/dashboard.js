import express from 'express';
const router = express.Router();

router.get('/summary', async (req, res) => {
  const db = req.app.locals.db;
  const [reservationCount] = await db.all("SELECT COUNT(*) AS count FROM reservations WHERE status IN ('Pending', 'Confirmed')");
  const [activeOrders] = await db.all("SELECT COUNT(*) AS count FROM orders WHERE status IN ('Pending', 'Preparing', 'Served')");
  const [revenue] = await db.all("SELECT COALESCE(SUM(total_amount), 0) AS total FROM orders WHERE status != 'Cancelled'");
  const popular = await db.all(
    `SELECT m.name, SUM(oi.quantity) AS quantity
     FROM order_items oi
     JOIN menu_items m ON oi.menu_item_id = m.id
     GROUP BY oi.menu_item_id
     ORDER BY quantity DESC
     LIMIT 5`
  );

  res.json({
    reservationCount: reservationCount.count,
    activeOrders: activeOrders.count,
    revenue: revenue.total,
    popularItems: popular,
  });
});

export default router;
