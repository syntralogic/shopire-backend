const express = require('express');
const router  = express.Router();
const Cart    = require('../models/Cart');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');

// Helper: shape cart items the way the frontend expects
// item.id (=productId), item.product_id, item.name, item.image, item.price, item.quantity
function shapeItems(cart, productsMap) {
  return cart.items.map(i => {
    const p = productsMap[i.product.toString()] || {};
    return {
      id: i.product.toString(),
      product_id: i.product.toString(),
      name: p.name || '',
      image: p.image || '',
      stock: p.stock ?? 0,
      price: i.price,
      quantity: i.quantity
    };
  });
}

// GET CART
router.get('/', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || cart.items.length === 0) return res.json({ items: [], total: '0.00', count: 0 });

    const productIds = cart.items.map(i => i.product);
    const products = await Product.find({ _id: { $in: productIds } });
    const productsMap = {};
    products.forEach(p => { productsMap[p._id.toString()] = p; });

    const items = shapeItems(cart, productsMap);
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    res.json({ items, total: total.toFixed(2), count: items.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ADD TO CART
router.post('/add', auth, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    if (!product_id) return res.status(400).json({ message: 'Product ID is required.' });

    const product = await Product.findById(product_id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    if (product.stock < quantity) return res.status(400).json({ message: 'Not enough stock.' });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    const existingIdx = cart.items.findIndex(i => i.product.toString() === product_id);
    if (existingIdx >= 0) {
      cart.items[existingIdx].quantity += parseInt(quantity);
    } else {
      cart.items.push({ product: product_id, quantity: parseInt(quantity), price: product.price });
    }

    await cart.save();
    res.json({ message: 'Added to cart!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// UPDATE QUANTITY (frontend calls /cart/update/:id where :id = product_id)
router.put('/update/:id', auth, async (req, res) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) return res.status(400).json({ message: 'Quantity must be at least 1.' });

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found.' });

    const item = cart.items.find(i => i.product.toString() === req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not in cart.' });

    item.quantity = parseInt(quantity);
    await cart.save();
    res.json({ message: 'Cart updated!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// REMOVE FROM CART (frontend calls /cart/remove/:id where :id = product_id)
router.delete('/remove/:id', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: 'Cart not found.' });
    cart.items = cart.items.filter(i => i.product.toString() !== req.params.id);
    await cart.save();
    res.json({ message: 'Item removed!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// CLEAR CART
router.delete('/clear', auth, async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
    res.json({ message: 'Cart cleared!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
