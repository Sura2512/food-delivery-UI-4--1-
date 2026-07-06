# Food Delivery Platform - Seller Dashboard Module

A production-ready seller/vendor dashboard system integrated into an existing food delivery application. Built with React.js, Tailwind CSS, Redux Toolkit, Express.js, and MySQL.

## 🎯 Features

### Seller Authentication
- **Seller Registration**: Create seller accounts with restaurant details
- **JWT-based Login**: Secure email/mobile and password authentication
- **Role-based Access Control**: BUYER, SELLER, and ADMIN roles
- **Protected Routes**: Seller-only access to dashboard and management features

### Restaurant Management
- Update restaurant details (name, address, opening/closing times)
- Toggle restaurant status (Open/Closed)
- Manage availability
- Upload restaurant logo/images

### Food Item Management
- **Add Food Items**: Create menu items with name, price, category, description, and image
- **Edit Food Items**: Update existing items
- **Delete Food Items**: Remove items from menu
- **Availability Toggle**: Mark items as Available or Out of Stock
- **Search & Filter**: Find items by name or category
- **Inventory Management**: Track available food items

### Order Management
- **View Orders**: See all incoming orders in real-time
- **Filter by Status**: Pending, Accepted, Delivered, Cancelled
- **Update Status**: Change order status as orders progress
- **Order Details**: Customer name, items count, total amount

### Dashboard & Analytics
- **Revenue Overview**: Track weekly and total revenue
- **Order Metrics**: Total orders, pending orders, delivered orders
- **Food Statistics**: Count of available menu items
- **Recent Orders**: Display latest bookings with status
- **Performance Cards**: Real-time seller insights

### UI/UX
- **Dark Elegant Theme**: Black background with orange/red gradient accents
- **Glassmorphism Design**: Modern frosted glass card effects
- **Responsive Layout**: Mobile, Tablet, Desktop support
- **Smooth Animations**: Hover effects and transitions
- **Modern Components**: Reusable, production-level React components

## 📦 Tech Stack

### Frontend
- **React.js** 19.2.0 - UI framework
- **Tailwind CSS** 3.4.4 - Utility-first CSS framework
- **Redux Toolkit** 1.9.5 - State management
- **React Router DOM** 7.13.1 - Routing
- **Axios** 1.7.5 - HTTP client
- **Vite** 7.3.1 - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** 4.18.2 - Web framework
- **MySQL 2** 3.4.2 - Database driver
- **JWT** 9.0.0 - Authentication
- **Bcryptjs** 2.4.3 - Password hashing
- **Express Validator** 7.1.1 - Input validation

### Database
- **MySQL** 8.0+ - Relational database

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- MySQL 8.0+
- Git

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd "food delivery UI (3)"
   npm install
   ```

2. **Configure Environment** (optional)
   Create `.env.local`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173`

### Backend Setup

1. **Install Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Setup Database**
   ```bash
   mysql -u root -p < models/schema.sql
   ```
   Or import `server/models/schema.sql` manually in MySQL Workbench.

3. **Configure Environment**
   Copy `.env.example` to `.env` and update:
   ```bash
   cp .env.example .env
   ```
   Edit `.env`:
   ```
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=food_delivery
   JWT_SECRET=your_secure_secret_key
   PORT=5000
   ```

4. **Start Backend Server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```
   API will be available at `http://localhost:5000`

## 📁 Project Structure

```
food delivery UI (3)/
├── src/
│   ├── components/
│   │   ├── seller/
│   │   │   ├── SellerSidebar.jsx
│   │   │   └── SellerNavbar.jsx
│   │   ├── SellerRoute.jsx
│   │   └── Header.jsx
│   ├── pages/
│   │   ├── seller/
│   │   │   ├── SellerLayout.jsx
│   │   │   ├── SellerLogin.jsx
│   │   │   ├── SellerRegister.jsx
│   │   │   ├── SellerDashboard.jsx
│   │   │   ├── SellerAddFood.jsx
│   │   │   ├── SellerManageFood.jsx
│   │   │   ├── SellerOrders.jsx
│   │   │   ├── SellerRestaurantSettings.jsx
│   │   │   └── SellerProfile.jsx
│   │   └── ... (buyer pages)
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── sellerApi.js
│   ├── store/
│   │   ├── store.js
│   │   └── sellerSlice.js
│   ├── App.jsx
│   └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── sellerController.js
│   │   ├── restaurantController.js
│   │   ├── foodController.js
│   │   └── orderController.js
│   ├── routes/
│   │   ├── sellerRoutes.js
│   │   ├── restaurantRoutes.js
│   │   ├── foodRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── schema.sql
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
└── tailwind.config.js
```

## 🔐 Authentication Flow

1. **Seller Registration** (`/seller/register`)
   - Create seller account with restaurant details
   - Password is hashed using bcryptjs
   - User stored in database

2. **Seller Login** (`/seller/login`)
   - Email or mobile + password authentication
   - JWT token generated (4-hour expiry)
   - Token stored in localStorage
   - User redirected to dashboard

3. **Protected Routes**
   - `SellerRoute` component verifies JWT
   - Checks for SELLER role
   - Redirects to login if unauthorized

## 📊 Database Schema

### sellers
- id, name, email, mobile, password
- restaurant_name, restaurant_description, address
- contact_number, cuisine_type
- opening_time, closing_time, logo_url
- status (OPEN/CLOSED), role (SELLER/ADMIN)
- created_at, updated_at

### restaurants
- id, seller_id (FK)
- name, description, address, contact_number
- cuisine_type, opening_time, closing_time, logo_url
- is_open, is_available
- created_at, updated_at

### food_items
- id, restaurant_id (FK)
- name, description, category
- image_url, price
- status (ACTIVE/INACTIVE), is_available
- created_at, updated_at

### orders
- id, order_number (unique), seller_id (FK), restaurant_id (FK)
- customer_name, delivery_address
- total_amount, status, payment_method
- created_at, updated_at

### order_items
- id, order_id (FK), food_item_id (FK)
- quantity, item_price

## 🔗 API Endpoints

### Seller Authentication
- `POST /api/seller/register` - Register new seller
- `POST /api/seller/login` - Login seller
- `GET /api/seller/dashboard` - Get dashboard analytics (protected)

### Restaurants
- `POST /api/restaurants` - Create restaurant (protected, seller-only)
- `GET /api/restaurants/:id` - Get restaurant details (protected)
- `PUT /api/restaurants/:id` - Update restaurant (protected)

### Food Items
- `GET /api/foods` - Get all food items (protected)
- `POST /api/foods` - Add new food item (protected)
- `PUT /api/foods/:id` - Update food item (protected)
- `DELETE /api/foods/:id` - Delete food item (protected)

### Orders
- `GET /api/orders` - Get seller's orders (protected)
- `PATCH /api/orders/:id/status` - Update order status (protected)

## 🎨 Design System

### Color Palette
- **Background**: `#090909` (Seller black)
- **Panel**: `#121212` (Deep slate)
- **Accent**: `#ff6d3a` (Orange red)
- **Text**: `#f8f8f8` (Near white)
- **Border**: `#2b2b2b` (Subtle gray)

### Components
- **Buttons**: Gradient orange-to-rose with hover scale effect
- **Cards**: Rounded 3xl with 1px border and soft shadow
- **Input**: Rounded 3xl with focus state on border
- **Tables**: Overflow-x-auto with hover states
- **Sidebar**: Animated nav links with active state highlighting

## ✅ Testing Credentials (Local Mode)

Since the current frontend uses localStorage for auth, you can test with:

**Seller Registration**: Use `/seller/register` page
**Test Seller**: 
- Email: `test@restaurant.com`
- Password: `password123`

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md/lg)
- **Desktop**: 1024px+ (xl/2xl)

All seller pages are fully responsive using Tailwind breakpoints.

## 🔄 Integration with Existing Buyer App

The seller module is completely isolated:
- ✅ New routes under `/seller/*`
- ✅ Separate authentication context methods
- ✅ Independent Redux state for seller
- ✅ Dedicated styling (doesn't affect buyer UI)
- ✅ Separate navigation links

Buyer features remain unchanged at `/` `/login` `/register` `/restaurant` `/cart` etc.

## 🛠️ Future Enhancements

1. **Image Upload Service**
   - Integrate with AWS S3 or Cloudinary
   - Image optimization and compression

2. **Real-time Notifications**
   - WebSocket integration for live order updates
   - Desktop and browser notifications

3. **Advanced Analytics**
   - Sales charts and graphs
   - Customer insights and ratings
   - Peak hours analysis

4. **Payment Integration**
   - Stripe or Razorpay integration
   - Seller payouts and settlements

5. **Multi-Restaurant Support**
   - Sellers managing multiple restaurants
   - Batch operations across restaurants

6. **Mobile App**
   - React Native mobile version
   - Push notifications

## 📝 Development Notes

- All seller pages use Tailwind CSS for styling
- Redux Toolkit for state management (ready for backend integration)
- Axios service layer for API calls
- Comprehensive error handling (to be enhanced)
- Form validation using express-validator on backend

## 🐛 Known Limitations

- Current frontend uses localStorage for auth (use real JWT in production)
- Image uploads not yet connected to backend
- Real-time updates require WebSocket implementation
- Email notifications not configured

## 📄 License

This project is part of the Food Delivery Platform. All rights reserved.

---

**Questions or Issues?** Check the documentation or create an issue in the repository.
