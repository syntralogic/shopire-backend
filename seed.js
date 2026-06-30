const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();
const bcrypt   = require('bcryptjs');
const connectDB = require('./config/db');

const User     = require('./models/User');
const Category = require('./models/Category');
const Product  = require('./models/Product');

const seed = async () => {
  await connectDB();
  console.log('🌱 Seeding database...');

  await User.deleteMany();
  await Category.deleteMany();
  await Product.deleteMany();

  const admin = await User.create({
    name: 'Admin',
    email: 'admin@shopire.com',
    password: await bcrypt.hash('admin123', 12),
    role: 'admin'
  });
  console.log('✅ Admin created: admin@shopire.com / admin123');

  await Category.insertMany([
    { name: 'Electronics',   slug: 'electronics',   image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400' },
    { name: 'Fashion',       slug: 'fashion',        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400' },
    { name: 'Home & Living', slug: 'home-living',    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400' },
    { name: 'Sports',        slug: 'sports',         image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400' },
    { name: 'Beauty',        slug: 'beauty',         image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400' },
  ]);
  console.log('✅ Categories created');

  const products = await Product.insertMany([
    { name: 'iPhone 15 Pro', description: 'Latest Apple flagship with A17 Pro chip', price: 1199, old_price: 1299, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400', category: 'electronics', category_name: 'Electronics', brand: 'Apple', badge: 'New', stock: 50, rating: 4.8, reviews: 230, featured: true },
    { name: 'Samsung 4K TV 55"', description: 'Crystal clear 4K OLED display', price: 799, old_price: 999, image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400', category: 'electronics', category_name: 'Electronics', brand: 'Samsung', badge: 'Sale', stock: 30, rating: 4.6, reviews: 145, featured: true },
    { name: 'Sony WH-1000XM5', description: 'Industry-leading noise cancellation headphones', price: 349, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', category: 'electronics', category_name: 'Electronics', brand: 'Sony', stock: 80, rating: 4.9, reviews: 512, featured: true },
    { name: 'MacBook Air M3', description: 'Supercharged by M3 chip, all-day battery', price: 1299, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', category: 'electronics', category_name: 'Electronics', brand: 'Apple', badge: 'Best Seller', stock: 25, rating: 4.9, reviews: 320, featured: true },
    { name: "Men's Classic T-Shirt", description: '100% cotton premium quality', price: 29, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', category: 'fashion', category_name: 'Fashion', brand: 'Shopire Basics', stock: 200, rating: 4.3, reviews: 89 },
    { name: "Women's Floral Dress", description: 'Elegant summer dress for all occasions', price: 59, image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400', category: 'fashion', category_name: 'Fashion', brand: 'Shopire Basics', stock: 120, rating: 4.5, reviews: 201 },
    { name: 'Running Sneakers', description: 'Lightweight and comfortable for daily runs', price: 89, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', category: 'fashion', category_name: 'Fashion', brand: 'SprintFit', stock: 150, rating: 4.4, reviews: 178 },
    { name: 'Leather Handbag', description: 'Genuine leather, spacious compartments', price: 129, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', category: 'fashion', category_name: 'Fashion', brand: 'Luxe Co.', stock: 60, rating: 4.7, reviews: 94 },
    { name: 'Minimalist Table Lamp', description: 'Modern design with warm LED light', price: 49, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', category: 'home-living', category_name: 'Home & Living', brand: 'LumeHome', stock: 90, rating: 4.6, reviews: 67 },
    { name: 'Ceramic Coffee Mug Set', description: 'Set of 4 hand-crafted ceramic mugs', price: 39, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400', category: 'home-living', category_name: 'Home & Living', brand: 'Hearth', stock: 200, rating: 4.8, reviews: 152 },
    { name: 'Yoga Mat Pro', description: 'Non-slip 6mm thick exercise mat', price: 45, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', category: 'sports', category_name: 'Sports', brand: 'FlexFit', stock: 110, rating: 4.5, reviews: 88 },
    { name: 'Protein Shaker Bottle', description: 'Leak-proof BPA-free 700ml bottle', price: 19, image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400', category: 'sports', category_name: 'Sports', brand: 'FlexFit', stock: 300, rating: 4.3, reviews: 210 },
    { name: 'Vitamin C Serum', description: 'Brightening and anti-aging face serum', price: 35, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400', category: 'beauty', category_name: 'Beauty', brand: 'GlowLab', stock: 180, rating: 4.6, reviews: 430 },
    { name: 'Hydrating Face Cream', description: 'Deep moisturizing 24hr formula', price: 42, image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=400', category: 'beauty', category_name: 'Beauty', brand: 'GlowLab', stock: 160, rating: 4.7, reviews: 310 },
  ]);
  console.log('✅ Products created:', products.length);

  console.log('\n🎉 Database seeded successfully!');
  console.log('👤 Admin: admin@shopire.com / admin123');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
