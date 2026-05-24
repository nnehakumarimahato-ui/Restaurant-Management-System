import express from 'express';
const router = express.Router();

router.get('/', async (req, res) => {
  const db = req.app.locals.db;
  const tables = await db.all('SELECT * FROM tables ORDER BY number');
  res.json(tables);
});

export default router;
