const express = require('express');
const router  = express.Router();
const Order   = require('../models/Order');
const Cart    = require('../models/Cart');
const Product = require('../models/Product');
const { auth, adminAuth } = require('../middleware/auth');

// PLACE ORDER (frontend sends: name, email, phone, address, city, items, total)
router.post('/place', auth, async (req, res) => {
  try {
    const { name, email, phone, address, city, items, total } = req.body;
    if (!name || !address || !items || items.length === 0) {
      return res.status(400).json({ message: 'Order details are incomplete.' });
    }

    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product_id);
      if (!product) return res.status(404).json({ message: `Product not found: ${item.product_id}` });
      if (product.stock < item.quantity) return res.status(400).json({ message: `Not enough stock for: ${product.name}` });
      orderItems.push({ product: product._id, name: product.name, price: item.price ?? product.price, quantity: item.quantity });
      product.stock -= item.quantity;
      await product.save();
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      total,
      name, email, phone, address, city
    });

    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });

    res.status(201).json({ message: 'Order placed successfully!', orderId: order._id });
  } catch (err) {
    res.status(500).json({ message: 'Order could not be placed.', error: err.message });
  }
});

// MY ORDERS
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ALL ORDERS (Admin) — frontend calls /orders/all
router.get('/all', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// UPDATE ORDER STATUS (Admin)
router.put('/status/:id', adminAuth, async (req, res) => {
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  const { status } = req.body;
  if (!validStatuses.includes(status)) return res.status(400).json({ message: 'Invalid status.' });

  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    res.json({ message: 'Order status updated!', order });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// SINGLE ORDER (placed after /all and /my to avoid route collision)
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied.' });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
