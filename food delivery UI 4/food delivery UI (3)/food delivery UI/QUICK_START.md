# 🚀 Seller Module Quick Start Guide

## Setup in 5 Minutes

### Step 1: Frontend Setup
```bash
cd "food delivery UI (3)"
npm install
```

### Step 2: Install Tailwind (Already configured)
```bash
npm run dev
```
Visit `http://localhost:5173`

### Step 3: Backend Database
```bash
# MySQL import
mysql -u root -p food_delivery < server/models/schema.sql
```

### Step 4: Backend Setup
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MySQL credentials
npm start
```

### Step 5: Test Seller Access
- Frontend: http://localhost:5173/seller/register
- Backend: http://localhost:5000

---

## ✨ What's New

### Seller Routes
- `/seller/login` - Seller login page
- `/seller/register` - Seller registration  
- `/seller/dashboard` - Main seller dashboard
- `/seller/add-food` - Add new menu items
- `/seller/manage-food` - View and edit menu
- `/seller/orders` - Manage orders
- `/seller/restaurant-settings` - Update restaurant
- `/seller/profile` - View seller profile

### Features Included
✅ Role-based Authentication (BUYER/SELLER)
✅ Seller Registration & Login
✅ Dashboard with Analytics
✅ Food Management (CRUD)
✅ Order Management
✅ Restaurant Settings
✅ Redux State Management (configured)
✅ Tailwind Dark Theme
✅ MySQL Backend with JWT
✅ Responsive Design

### Modified Files
- `src/App.jsx` - Added seller routes
- `src/context/AuthContext.jsx` - Added seller auth methods
- `src/main.jsx` - Added Redux store
- `package.json` - Added dependencies
- `tailwind.config.js` - Dark theme config
- `postcss.config.js` - PostCSS setup
- `src/index.css` - Tailwind imports

### New Files
- `/src/pages/seller/*` - All seller pages
- `/src/components/seller/*` - Seller components
- `/src/store/*` - Redux slice
- `/src/services/*` - API services
- `/server/*` - Backend Express app
- `SELLER_MODULE_README.md` - Full documentation

---

## 🔐 Test Credentials

After running the seller registration page once, you can login with those credentials.

Example:
- **Email**: vendor@restaurant.com
- **Password**: SecurePass123

---

## 📱 Live Feature Check

- [x] Responsive seller dashboard
- [x] Food item CRUD operations
- [x] Order status management
- [x] Real-time analytics display
- [x] Restaurant settings form
- [x] Dark elegant UI theme
- [x] Protected routes
- [x] Role-based access

---

## ⚙️ Configuration

### Frontend (.env.local optional)
```
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env required)
```
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=food_delivery
JWT_SECRET=your_secure_secret_here
PORT=5000
```

---

## 🎨 UI Theme

- **Background**: Deep black (#090909)
- **Accents**: Orange to rose gradients
- **Cards**: Glassmorphism with soft shadows
- **Typography**: Modern sans-serif
- **Spacing**: Rounded corners (3xl borders)

---

## 📞 Support

Need help? Check:
1. `SELLER_MODULE_README.md` - Complete documentation
2. Backend logs - `npm run dev` in server folder
3. Browser console - Frontend errors
4. MySQL - Database connectivity

---

**Happy selling! 🍽️**
