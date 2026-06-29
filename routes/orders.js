const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, adminOnly } = require('../middleware/auth');

// ── PLACE ORDER ──
router.post('/place', verifyToken, async (req, res) => {
  const { name, email, phone, address, city, items, total } = req.body;
  if (!name || !address || !items || items.length === 0)
    return res.status(400).json({ message: 'Order details are incomplete.' });

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // Insert order
    const [orderResult] = await conn.query(
      'INSERT INTO orders (user_id, total, name, email, phone, address, city) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.user.id, total, name, email, phone, address, city]
    );
    const orderId = orderResult.insertId;

    // Insert order items
    for (const item of items) {
      await conn.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price]
      );
      // Reduce stock
      await conn.query(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Clear user's cart
    await conn.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);

    await conn.commit();
    res.status(201).json({ message: 'Order placed successfully!', orderId });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ message: 'Order could not be placed.', error: err.message });
  } finally {
    conn.release();
  }
});

// ── MY ORDERS ──
router.get('/my', verifyToken, async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT o.*, GROUP_CONCAT(CONCAT(oi.quantity, 'x ', p.name) SEPARATOR ', ') as items_summary
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = ?
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [req.user.id]
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── ALL ORDERS (Admin) ──
router.get('/all', verifyToken, adminOnly, async (req, res) => {
  try {
    const [orders] = await db.query(
      `SELECT o.*, u.name as user_name, u.email as user_email
       FROM orders o JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── UPDATE ORDER STATUS (Admin) ──
router.put('/status/:id', verifyToken, adminOnly, async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status))
    return res.status(400).json({ message: 'Invalid status.' });

  try {
    await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Order status updated!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
