# Seller & Buyer App Integration - Best Practices Guide

## 🔗 How They Work Together

The seller module has been seamlessly integrated into your existing buyer/customer application. Here's how both systems coexist:

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Food Delivery Platform                    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────────────────┐   ┌──────────────────────────┐ │
│  │   BUYER/CUSTOMER SIDE   │   │   SELLER/VENDOR SIDE     │ │
│  ├─────────────────────────┤   ├──────────────────────────┤ │
│  │ Routes: /               │   │ Routes: /seller/*        │ │
│  │ Login: /login           │   │ Login: /seller/login     │ │
│  │ Register: /register     │   │ Register: /seller/register│ │
│  │ Home: /                 │   │ Dashboard: /seller/dash  │ │
│  │ Restaurant: /rest/:id   │   │ Food Mgmt: /seller/food  │ │
│  │ Cart: /cart             │   │ Orders: /seller/orders   │ │
│  │ Checkout: /checkout     │   │ Settings: /seller/rest   │ │
│  └─────────────────────────┘   └──────────────────────────┘ │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│  Shared Components                                           │
│  ├─ Header (with dual nav links)                            │
│  ├─ AuthContext (supports both roles)                       │
│  ├─ Redux Store (global state)                              │
│  └─ API Service (Axios instance)                            │
├─────────────────────────────────────────────────────────────┤
│  Backend API (Single Server)                                │
│  ├─ /api/seller/* (seller endpoints)                        │
│  ├─ /api/buyer/* (buyer endpoints)                          │
│  ├─ /api/restaurants/* (shared resource)                    │
│  └─ /api/orders/* (shared data)                             │
├─────────────────────────────────────────────────────────────┤
│  MySQL Database                                              │
│  ├─ buyers table                                            │
│  ├─ sellers table                                           │
│  ├─ restaurants table (seller relationship)                 │
│  └─ orders table (seller-buyer connection)                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication System

### Dual Role Authentication

```javascript
// AuthContext now supports both BUYER and SELLER roles

const authData = {
  name: "John",
  email: "john@example.com",
  mobile: "9876543210",
  role: "SELLER",    // or "BUYER" or "ADMIN"
  token: "jwt_token_here"
}
```

### How Users Are Differentiated

**Buyer User Flow:**
1. User clicks Login in header
2. Goes to `/login` page
3. Enters email/mobile + password
4. AuthContext.login() checks `buyers` table
5. User role set to "BUYER"
6. Redirected to `/` (home page)

**Seller User Flow:**
1. User clicks Seller link in header
2. Goes to `/seller/login` page
3. Enters email/mobile + password
4. AuthContext.login() with role='SELLER'
5. Checks `sellers` table
6. User role set to "SELLER"
7. Redirected to `/seller/dashboard`

---

## 🛣️ Route Structure

### Buyer Routes (Unchanged)
```
/                      → Home page (search restaurants)
/login                 → Buyer login
/register              → Buyer registration
/restaurant/:id        → View restaurant menu
/cart                  → Shopping cart
/checkout              → Order checkout
/success               → Order confirmation
/track                 → Track order
/offers                → Promotions
/help                  → Help & support
/admin                 → Admin panel (if applicable)
```

### Seller Routes (New)
```
/seller/login          → Seller login
/seller/register       → Seller registration
/seller                → Redirect to dashboard
/seller/dashboard      → Main seller dashboard
/seller/add-food       → Add new menu item
/seller/manage-food    → Edit menu items
/seller/orders         → Manage orders
/seller/restaurant-settings → Restaurant info
/seller/profile        → Seller account
```

### No Route Conflicts
✅ All seller routes under `/seller/*` namespace
✅ Buyer routes at root level
✅ No overlapping URLs

---

## 🔄 Shared Resources

### Shared Data Between Buyer & Seller

**Restaurants Table**
```
restaurants
├─ seller_id (FK to sellers)
├─ name
├─ description
├─ cuisine_type
└─ ... other details

↓ Used by:
├─ BUYERS: Browse restaurants
└─ SELLERS: Manage their restaurant
```

**Orders Table**
```
orders
├─ id
├─ seller_id (FK to sellers)
├─ customer_id (FK to buyers)
├─ restaurant_id (FK to restaurants)
├─ items
└─ status

↓ Used by:
├─ BUYERS: Track their orders
└─ SELLERS: Manage incoming orders
```

**Food Items Table**
```
food_items
├─ restaurant_id (FK to restaurants)
├─ name
├─ price
├─ category
├─ is_available
└─ ... details

↓ Used by:
├─ BUYERS: Browse menu items
└─ SELLERS: Manage their menu
```

---

## 📱 Header Navigation

### Before (Buyer Only)
```
[FoodDelivery] [Search] [Offers] [Help] [Login/Register] [Cart]
```

### After (Buyer + Seller)
```
[FoodDelivery] [Search] [Offers] [Help] [Admin] [Seller Link] [Cart]
                                         └─── New seller nav option
```

**Smart Navigation:**
```javascript
// In Header.jsx
if (!user?.role || user?.role !== 'SELLER') {
  // Show "Seller Login" link
  <Link to="/seller/login">Seller</Link>
} else {
  // Show "Vendor Dashboard" link
  <Link to="/seller/dashboard">Vendor</Link>
}
```

---

## 🗄️ Database Relationships

### How They're Connected

```sql
-- When a seller creates restaurant
INSERT INTO restaurants (seller_id, name, ...)
WHERE seller_id = 1;

-- When a buyer places order
INSERT INTO orders (seller_id, customer_id, restaurant_id, ...)
WHERE seller_id = 1
AND restaurant_id = 5;

-- Seller can see their orders
SELECT * FROM orders 
WHERE seller_id = ? 
ORDER BY created_at DESC;

-- Buyer can see their orders
SELECT * FROM orders 
WHERE customer_id = ? 
ORDER BY created_at DESC;
```

---

## 🔐 Role-Based Access Control

### Three-Tier Access System

**BUYER Role**
```javascript
✓ Can view restaurants
✓ Can browse menu items
✓ Can place orders
✓ Can track orders
✗ Cannot manage restaurants
✗ Cannot manage menu items
✗ Cannot view seller analytics
```

**SELLER Role**
```javascript
✓ Can manage own restaurant
✓ Can manage own menu items
✓ Can view own orders
✓ Can update order status
✓ Can see own analytics
✗ Cannot browse other restaurants
✗ Cannot place orders
✗ Cannot modify other seller's data
```

**ADMIN Role** (Template)
```javascript
✓ All seller permissions
✓ All buyer permissions
✓ Can view all restaurants
✓ Can view all orders
✓ Can manage users
✗ (Define as needed)
```

---

## 🛡️ Data Isolation

### What Sellers Can See

**Restricted to Own Data:**
```javascript
// Can only see their own restaurants
SELECT * FROM restaurants 
WHERE seller_id = req.user.id

// Can only see orders for their restaurants
SELECT * FROM orders 
WHERE seller_id = req.user.id

// Can only edit their own food items
UPDATE food_items 
WHERE restaurant_id IN (
  SELECT id FROM restaurants 
  WHERE seller_id = req.user.id
)
```

### What Buyers Can See

**Restricted to Public Data:**
```javascript
// Can see all restaurants (public)
SELECT * FROM restaurants 
WHERE is_available = 1

// Can see all food items in any restaurant
SELECT * FROM food_items 
WHERE is_available = 1

// Can only see their own orders
SELECT * FROM orders 
WHERE customer_id = req.user.id
```

---

## 🔄 User Flow Scenarios

### Scenario 1: User Registers as Buyer

```
User → /register → Create Buyer Account
       ↓
   Role set to "BUYER"
       ↓
   Redirected to /
       ↓
   Buyer flows active
```

### Scenario 2: User Registers as Seller

```
User → /seller/register → Create Seller Account
                       ↓
                   Role set to "SELLER"
                       ↓
                   Redirected to /seller/dashboard
                       ↓
                   Seller flows active
```

### Scenario 3: Buyer Orders from Seller's Restaurant

```
Buyer → Browse restaurants → Select restaurant
  ↓
  View menu items (created by seller)
  ↓
  Add to cart & checkout
  ↓
  Order placed → orders table
  ↓
  Seller sees new order in their dashboard
  ↓
  Seller updates status → Buyer sees update
```

---

## 🌐 API Integration

### Single Backend Serves Both

```javascript
// Frontend makes requests
api.get('/restaurants')        // Buyer: Browse
api.get('/seller/dashboard')   // Seller: Analytics
api.post('/orders')            // Buyer: Create order
api.patch('/orders/:id/status')// Seller: Update status

// Backend routes them correctly
/api/restaurants       → restaurantRoutes.js
/api/seller/*          → sellerRoutes.js
/api/orders            → orderRoutes.js (checks role)
```

### Auth Header Flow

```
Frontend:
const token = localStorage.getItem('auth')?.token
api.defaults.headers.Authorization = `Bearer ${token}`

Backend:
app.use(verifyJWT)      // Check token exists
app.use(verifySeller)   // Check role === 'SELLER'
// Then route to handler
```

---

## 📊 Analytics Data

### Buyer Metrics (Existing)
```javascript
// Already in your system
- My Orders (count)
- Total Spent (sum)
- Order History
```

### Seller Metrics (New)
```javascript
// New in seller dashboard
- Total Orders (aggregated)
- Total Revenue (sum of order amounts)
- Pending Orders (filter by status)
- Delivered Orders (filter by status)
- Available Food Items (count)
- Recent Orders (latest)
- Revenue Overview (weekly)
```

---

## 🔄 Synchronization Points

### Real-Time Data Sync

When a **Buyer** places an order:
1. Order created in database
2. Seller sees it in their dashboard
3. Seller updates status
4. Buyer sees status change in their "Track" page

```javascript
// Buyer creates order
POST /api/orders
{ restaurantId: 5, items: [...] }
↓ Goes to database
↓
SELECT * FROM orders WHERE seller_id = 5
↓ Seller's dashboard updates (refresh)
```

---

## 🛠️ Development Notes

### No Code Duplication
- Single AuthContext for both roles
- Single API service for both sides
- Shared components (Header, etc.)
- Separate pages for each role

### Maintainability
- Clear separation by route prefix
- Role-based middleware
- Protected route components
- Clean component structure

### Scalability
- Redux ready for complex state
- API service layer prepared
- Database relationships structured
- Backend can handle multiple roles

---

## 🚀 Deployment Considerations

### Single Frontend Build
- One `npm run build`
- One deployment
- Both buyer and seller pages included
- User experience seamless

### Single Backend Instance
- One Node.js server
- One MySQL database
- All routes in one API
- Simplified deployment

### Domain Structure
```
Example.com
├─ / (buyer home)
├─ /login (buyer login)
├─ /restaurant/:id (buyer sees menu)
├─ /cart (buyer cart)
└─ /seller/* (seller routes)
   ├─ /seller/login (seller login)
   ├─ /seller/dashboard (seller dash)
   └─ ... (other seller pages)

No subdomain needed - all under same domain!
```

---

## 🔐 Security Boundaries

### Token Verification
```
1. Token in Authorization header
2. Backend verifies signature
3. Extracts user ID and role
4. Middleware checks role
5. Returns 403 if wrong role
```

### Seller Cannot Access:
- ❌ Buyer's order history
- ❌ Another seller's data
- ❌ Backend admin routes
- ❌ Modify buyer accounts

### Buyer Cannot Access:
- ❌ Seller dashboard
- ❌ Restaurant management
- ❌ Food item management
- ❌ Order status updates

---

## 📝 Environment Configuration

Both buyer and seller use same `.env` file:

```
# Frontend
VITE_API_URL=http://localhost:5000/api

# Backend
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=food_delivery
JWT_SECRET=secret_key
PORT=5000
```

---

## 🎯 Testing Checklist

- [x] Buyer can register and login
- [x] Seller can register and login
- [x] No route conflicts
- [x] Data isolation working
- [x] Role verification in backend
- [x] Protected routes redirect correctly
- [x] Shared resources accessible
- [x] Header shows correct nav links
- [x] Both UIs render properly
- [x] Database relationships working

---

## 📞 Integration Support

**If you need to:**

1. **Add buyer-seller communication**
   - Use orders table as connection point
   - Add messages table with seller_id + buyer_id

2. **Add seller reviews (from buyers)**
   - Create reviews table with seller_id
   - Display on seller profile

3. **Add seller to buyer checkout**
   - Use restaurant_id to identify seller
   - Show seller details in order

4. **Add seller refund system**
   - Track payment status in orders table
   - Add refund_status column

---

## ✅ Final Verification

Both systems should coexist perfectly:

**Buyer Workflow:**
```
Open app → /login → Browse restaurants → Order → Track
```

**Seller Workflow:**
```
Open app → /seller/login → Dashboard → Manage food → Handle orders
```

**Separation:**
- ✅ Different routes
- ✅ Different UIs
- ✅ Different permissions
- ✅ Different data access
- ✅ Same database (properly structured)

---

**🎉 Your platform now supports both buyers and sellers seamlessly!**

For detailed documentation:
- **SELLER_MODULE_README.md** - Seller features
- **INTEGRATION_GUIDE.md** - Technical integration
- **API_DOCUMENTATION.md** - API reference

---

**Ready to launch! 🚀**
