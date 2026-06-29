const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, adminOnly } = require('../middleware/auth');

// ── GET ALL PRODUCTS ──
router.get('/', async (req, res) => {
  try {
    const { category, search, sort, limit = 20, page = 1 } = req.query;
    let query = `SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE 1=1`;
    const params = [];

    if (category) { query += ' AND c.slug = ?'; params.push(category); }
    if (search)   { query += ' AND p.name LIKE ?'; params.push(`%${search}%`); }

    if (sort === 'price_asc')  query += ' ORDER BY p.price ASC';
    else if (sort === 'price_desc') query += ' ORDER BY p.price DESC';
    else if (sort === 'rating') query += ' ORDER BY p.rating DESC';
    else query += ' ORDER BY p.created_at DESC';

    const offset = (page - 1) * limit;
    query += ` LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [products] = await db.query(query, params);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── GET SINGLE PRODUCT ──
router.get('/:id', async (req, res) => {
  try {
    const [products] = await db.query(
      'SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = ?',
      [req.params.id]
    );
    if (products.length === 0)
      return res.status(404).json({ message: 'Product not found.' });
    res.json(products[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── ADD PRODUCT (Admin) ──
router.post('/', verifyToken, adminOnly, async (req, res) => {
  const { name, description, price, old_price, stock, category_id, image, badge } = req.body;
  if (!name || !price)
    return res.status(400).json({ message: 'Name and price are required.' });

  try {
    const [result] = await db.query(
      'INSERT INTO products (name, description, price, old_price, stock, category_id, image, badge) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, description, price, old_price, stock || 0, category_id, image, badge]
    );
    res.status(201).json({ message: 'Product added!', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── UPDATE PRODUCT (Admin) ──
router.put('/:id', verifyToken, adminOnly, async (req, res) => {
  const { name, description, price, old_price, stock, category_id, image, badge } = req.body;
  try {
    await db.query(
      'UPDATE products SET name=?, description=?, price=?, old_price=?, stock=?, category_id=?, image=?, badge=? WHERE id=?',
      [name, description, price, old_price, stock, category_id, image, badge, req.params.id]
    );
    res.json({ message: 'Product updated!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── DELETE PRODUCT (Admin) ──
router.delete('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ── GET CATEGORIES ──
router.get('/categories/all', async (req, res) => {
  try {
    const [cats] = await db.query('SELECT * FROM categories');
    res.json(cats);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
