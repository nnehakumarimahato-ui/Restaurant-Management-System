import express from 'express';
const router = express.Router();

router.post('/login', async (req, res) => {
  const db = req.app.locals.db;
  const { email, role } = req.body;

  if (!email || !role) {
    return res.status(400).json({ error: 'Email and role are required.' });
  }

  const user = await db.get('SELECT id, name, role, email FROM users WHERE email = ? AND role = ?', [email, role]);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials or role does not match.' });
  }

  res.json(user);
});

export default router;
