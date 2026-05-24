import express from 'express';
import cors from 'cors';
import { openDb } from './db.js';
import reservationsRouter from './routes/reservations.js';
import ordersRouter from './routes/orders.js';
import menuItemsRouter from './routes/menuItems.js';
import dashboardRouter from './routes/dashboard.js';
import tablesRouter from './routes/tables.js';
import authRouter from './routes/auth.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/reservations', reservationsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/menu-items', menuItemsRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/tables', tablesRouter);
app.use('/api/auth', authRouter);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;
openDb().then((db) => {
  app.locals.db = db;
  const server = app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Set a different PORT environment variable or stop the conflicting process.`);
      process.exit(1);
    }
    console.error('Server error:', err);
    process.exit(1);
  });
}).catch((error) => {
  console.error('Unable to open database', error);
  process.exit(1);
});
