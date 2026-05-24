import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbFile = path.join(__dirname, 'data', 'restaurant.db');

export async function openDb() {
  const db = await open({
    filename: dbFile,
    driver: sqlite3.Database,
  });

  await db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      email TEXT
    );

    CREATE TABLE IF NOT EXISTS tables (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      number INTEGER NOT NULL UNIQUE,
      seats INTEGER NOT NULL,
      location TEXT
    );

    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT,
      price REAL NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      customer_phone TEXT,
      table_id INTEGER NOT NULL,
      reservation_time TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL DEFAULT 120,
      guest_count INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(table_id) REFERENCES tables(id)
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reservation_id INTEGER,
      table_id INTEGER NOT NULL,
      waiter_name TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      total_amount REAL NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(reservation_id) REFERENCES reservations(id),
      FOREIGN KEY(table_id) REFERENCES tables(id)
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      menu_item_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY(order_id) REFERENCES orders(id),
      FOREIGN KEY(menu_item_id) REFERENCES menu_items(id)
    );
  `);

  const users = await db.all('SELECT id FROM users LIMIT 1');
  if (!users.length) {
    await db.run(`INSERT INTO users (name, role, email) VALUES
      ('Alice Johnson', 'Customer', 'alice@example.com'),
      ('Mira Patel', 'Waiter', 'waiter@example.com'),
      ('Justin Reed', 'Chef', 'chef@example.com'),
      ('Admin User', 'Admin', 'admin@example.com')
    `);

    await db.run(`INSERT INTO tables (number, seats, location) VALUES
      (1, 2, 'Window'),
      (2, 4, 'Center'),
      (3, 4, 'Patio'),
      (4, 6, 'Private')
    `);

    await db.run(`INSERT INTO menu_items (name, category, price) VALUES
      ('Margherita Pizza', 'Pizza', 10.5),
      ('Caesar Salad', 'Salad', 8.0),
      ('Spaghetti Bolognese', 'Pasta', 12.0),
      ('Grilled Salmon', 'Mains', 18.5),
      ('Chocolate Lava Cake', 'Dessert', 7.5)
    `);
  }

  return db;
}
