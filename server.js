const express   = require('express');
const cors      = require('cors');
const path      = require('path');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();

// Connect MongoDB
connectDB();

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart',     require('./routes/cart'));
app.use('/api/orders',   require('./routes/orders'));

// Health Check
app.get('/api', (req, res) => {
  res.json({ message: '✅ SHOPIRE Backend is running!', version: '2.0.0', db: 'MongoDB' });
});

// 404
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✅ SHOPIRE Server running on port ${PORT}`);
  console.log(`📦 API: http://localhost:${PORT}/api`);
  console.log(`🍃 Database: MongoDB\n`);
});
