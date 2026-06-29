# ⚙️ SHOPIRE — Backend

> REST API for the SHOPIRE e-commerce platform built with Node.js, Express & MySQL.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

---

## 📁 Project Structure

```
shopire-backend/
├── server.js           # Entry point
├── package.json
├── .env                # Environment variables (not committed)
├── .env.example        # Sample env file
├── config/
│   └── db.js           # MySQL connection
├── middleware/
│   └── auth.js         # JWT authentication middleware
├── routes/
│   ├── auth.js         # /api/auth
│   ├── products.js     # /api/products
│   ├── cart.js         # /api/cart
│   └── orders.js       # /api/orders
└── uploads/            # Product image uploads
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT token |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Add product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |
| GET | `/api/cart` | Get user cart |
| POST | `/api/cart` | Add item to cart |
| DELETE | `/api/cart/:id` | Remove cart item |
| GET | `/api/orders` | Get user orders |
| POST | `/api/orders` | Place new order |

---

## 🚀 Getting Started

### 1 — Clone & Install

```bash
git clone https://github.com/syntralogic/shopire-backend.git
cd shopire-backend
npm install
```

### 2 — Setup Environment

```bash
cp .env.example .env
```

Edit `.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shopire_db
JWT_SECRET=your_random_secret_key
PORT=5000
```

### 3 — Setup Database

Import the SQL schema:

```bash
mysql -u root -p shopire_db < database.sql
```

### 4 — Run Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:5000`  
Health check: `http://localhost:5000/api`

---

## ✨ Features

- 🔐 JWT-based authentication
- 🛍️ Full product CRUD with image upload (Multer)
- 🛒 Cart management per user
- 📦 Order placement & tracking
- 🛡️ Admin-protected routes
- 🌐 CORS enabled for frontend connection

---

## 🌐 Deployment

Deployed on **Render** — [Live API](https://shopire-backend.onrender.com/api)

To deploy your own:
1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New Web Service → Import repo
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Add environment variables from `.env`  ✅

---

## 🔗 Related

- 🎨 Frontend Repo: [shopire-frontend](https://github.com/syntralogic/shopire-frontend)

---

## 👤 Author

**SyntraLogic**  
GitHub: [@syntralogic](https://github.com/syntralogic)