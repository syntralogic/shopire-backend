-- =============================================
-- SHOPIRE Database Setup
-- Import this file in phpMyAdmin
-- =============================================

CREATE DATABASE IF NOT EXISTS shopire_db;
USE shopire_db;

-- ── USERS TABLE ──
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── CATEGORIES TABLE ──
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── PRODUCTS TABLE ──
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  old_price DECIMAL(10,2),
  stock INT DEFAULT 0,
  category_id INT,
  image VARCHAR(255),
  badge VARCHAR(50),
  rating DECIMAL(2,1) DEFAULT 0,
  reviews_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- ── ORDERS TABLE ──
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  address TEXT NOT NULL,
  city VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ── ORDER ITEMS TABLE ──
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- ── CART TABLE ──
CREATE TABLE IF NOT EXISTS cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_cart_item (user_id, product_id)
);

-- ── SAMPLE CATEGORIES ──
INSERT INTO categories (name, slug) VALUES
('Smartphones', 'smartphones'),
('Laptops', 'laptops'),
('Audio', 'audio'),
('Gaming', 'gaming'),
('Cameras', 'cameras'),
('Monitors', 'monitors'),
('Wearables', 'wearables'),
('Tablets', 'tablets'),
('Headphones', 'headphones'),
('Furniture', 'furniture');

-- ── ADMIN USER (password: admin123) ──
INSERT INTO users (name, email, password, role) VALUES
('Admin', 'admin@shopire.com', '$2b$10$su/IgUck97I7YBPlAhCQ2O9YB4Y1oAkxAJF3u7/rOvodjlo7g6qae', 'admin');

-- ── SAMPLE PRODUCTS (20 products) ──
INSERT INTO products (name, description, price, old_price, stock, category_id, image, badge, rating, reviews_count) VALUES
('iPhone 15 Pro Max', 'Latest Apple flagship with A17 Pro chip, titanium design, 48MP camera system and USB-C.', 1199.00, 1299.00, 50, 1, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400', 'NEW', 4.9, 245),
('Samsung Galaxy S24 Ultra', 'Best Android phone with built-in S Pen, 200MP camera, and AI-powered features.', 1099.00, 1199.00, 35, 1, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', 'HOT', 4.8, 189),
('OnePlus 12 5G', 'Flagship killer with Snapdragon 8 Gen 3, Hasselblad camera, and 100W fast charging.', 699.00, 799.00, 45, 1, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', '-13%', 4.7, 134),
('MacBook Pro 14"', 'Apple M3 Pro chip, 18GB RAM, 512GB SSD — perfect for professionals.', 1999.00, 2199.00, 20, 2, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', '-9%', 4.9, 156),
('Dell XPS 15', 'Intel Core i9, 32GB RAM, RTX 4070, 4K OLED display — ultimate laptop.', 1799.00, 1999.00, 18, 2, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400', 'HOT', 4.7, 98),
('ASUS ROG Strix G16', 'Gaming laptop with RTX 4070, 165Hz display, RGB keyboard.', 1299.00, 1599.00, 15, 4, 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400', 'HOT', 4.7, 88),
('Sony WH-1000XM5', 'Industry-leading noise cancelling wireless headphones, 40 hour battery.', 299.00, 399.00, 80, 9, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', '-25%', 4.8, 312),
('JBL Charge 5', 'Portable waterproof speaker with 20 hours battery and powerbank feature.', 149.00, 179.00, 60, 3, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', '-17%', 4.6, 210),
('AirPods Pro 2nd Gen', 'Active noise cancellation, Adaptive Transparency, H2 chip.', 249.00, 299.00, 70, 3, 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400', 'NEW', 4.8, 445),
('Sony Alpha A7 IV', 'Full-frame mirrorless camera, 33MP, 4K 60fps video, pro autofocus.', 2499.00, 2799.00, 12, 5, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400', '-11%', 4.9, 89),
('Canon EOS R50', 'Compact mirrorless for beginners, 24MP, 4K video, dual pixel AF.', 699.00, 849.00, 25, 5, 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400', 'NEW', 4.6, 67),
('LG UltraWide 34"', '34-inch curved ultrawide monitor, IPS panel, 144Hz, HDR400.', 799.00, 999.00, 22, 6, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400', '-20%', 4.7, 143),
('Samsung Odyssey G7', '28-inch 4K gaming monitor, 144Hz, G-Sync compatible, curved.', 599.00, 699.00, 18, 6, 'https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?w=400', 'HOT', 4.8, 198),
('Apple Watch Series 9', 'Always-on display, health monitoring, carbon neutral, S9 chip.', 399.00, 499.00, 55, 7, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400', 'NEW', 4.8, 325),
('Samsung Galaxy Watch 6', 'Advanced health tracking, BioActive sensor, 40mm design.', 299.00, 349.00, 40, 7, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400', '-14%', 4.6, 187),
('iPad Pro 12.9" M2', 'Liquid Retina XDR display, M2 chip, Thunderbolt, WiFi 6E.', 1099.00, 1299.00, 30, 8, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', 'NEW', 4.9, 254),
('Samsung Galaxy Tab S9', '11-inch Dynamic AMOLED, Snapdragon 8 Gen 2, S Pen included.', 799.00, 899.00, 28, 8, 'https://images.unsplash.com/photo-1620283085068-5a9431e3e01b?w=400', '-11%', 4.7, 165),
('Razer DeathAdder V3', 'Ergonomic gaming mouse, 30K DPI optical sensor, 90-hour battery.', 99.00, 129.00, 100, 4, 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400', 'HOT', 4.7, 278),
('Logitech MX Keys', 'Advanced wireless illuminated keyboard, perfect typing experience.', 109.00, 129.00, 75, 2, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', '-15%', 4.6, 312),
('Bose QuietComfort 45', 'World-class noise cancellation, 24 hour battery, premium comfort.', 229.00, 329.00, 65, 9, 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400', '-30%', 4.7, 189);
