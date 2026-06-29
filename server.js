const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// ── CORS - Allow frontend ──
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── Routes ──
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart',     require('./routes/cart'));
app.use('/api/orders',   require('./routes/orders'));

// ── Health Check ──
app.get('/api', (req, res) => {
  res.json({ message: '✅ SHOPIRE Backend is running!', version: '1.0.0' });
});

// ── 404 Handler ──
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

// ── Error Handler ──
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error', error: err.message });
});

// ── Start Server ──
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✅ SHOPIRE Server is running: http://localhost:${PORT}`);
  console.log(`📦 API ready at: http://localhost:${PORT}/api`);
  console.log(`\n🔑 Admin Login: admin@shopire.com / admin123`);
  console.log(`📊 Database: ${process.env.DB_NAME || 'shopire_db'}\n`);
});
