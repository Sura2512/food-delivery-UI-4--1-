# Seller Module - API Documentation & Testing Guide

## 📡 API Overview

All seller API endpoints are prefixed with `/api/` and require JWT authentication (except login/register).

Base URL: `http://localhost:5000`

---

## 🔑 Authentication Endpoints

### 1. Register Seller
**POST** `/api/seller/register`

Creates a new seller account with restaurant details.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@restaurant.com",
  "mobile": "9876543210",
  "password": "SecurePass123!",
  "restaurantName": "Urban Spice",
  "restaurantAddress": "123 Food Street, City"
}
```

**Response (201):**
```json
{
  "id": 1,
  "email": "john@restaurant.com",
  "role": "SELLER",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- 400: Validation errors (missing fields)
- 409: Seller already exists

---

### 2. Login Seller
**POST** `/api/seller/login`

Authenticates a seller and returns JWT token.

**Request Body:**
```json
{
  "identifier": "john@restaurant.com",
  "password": "SecurePass123!"
}
```
*Note: `identifier` can be email or 10-digit mobile number*

**Response (200):**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@restaurant.com",
  "role": "SELLER",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- 401: Invalid credentials
- 500: Server error

---

### 3. Get Dashboard Analytics
**GET** `/api/seller/dashboard`

Retrieves seller's dashboard metrics.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "totalOrders": 312,
  "totalRevenue": 18400.50,
  "pendingOrders": 24,
  "deliveredOrders": 269,
  "availableFoodItems": 86
}
```

**Error Responses:**
- 401: Missing or invalid token
- 403: Expired token

---

## 🏪 Restaurant Management Endpoints

### 4. Create Restaurant
**POST** `/api/restaurants`

Creates a new restaurant for the seller.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Urban Spice",
  "description": "Modern delivery kitchen with authentic Indian cuisine",
  "address": "123 Food Street, Downtown",
  "contactNumber": "9876543210",
  "cuisineType": "Indian",
  "openingTime": "10:00",
  "closingTime": "23:00",
  "logoUrl": "https://example.com/logo.jpg",
  "isOpen": true,
  "isAvailable": true
}
```

**Response (201):**
```json
{
  "id": 5,
  "message": "Restaurant created"
}
```

---

### 5. Get Restaurant Details
**GET** `/api/restaurants/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": 5,
  "seller_id": 1,
  "name": "Urban Spice",
  "description": "Modern delivery kitchen...",
  "address": "123 Food Street",
  "contact_number": "9876543210",
  "cuisine_type": "Indian",
  "opening_time": "10:00",
  "closing_time": "23:00",
  "logo_url": "https://example.com/logo.jpg",
  "is_open": 1,
  "is_available": 1,
  "created_at": "2024-01-15 10:30:00",
  "updated_at": "2024-01-15 10:30:00"
}
```

---

### 6. Update Restaurant
**PUT** `/api/restaurants/:id`

Updates restaurant information.

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:** Same as Create Restaurant

**Response (200):**
```json
{
  "message": "Restaurant updated"
}
```

---

## 🍴 Food Item Management Endpoints

### 7. Get All Food Items
**GET** `/api/foods`

Retrieves all food items for the seller's restaurants.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
[
  {
    "id": 10,
    "name": "Paneer Butter Masala",
    "description": "Paneer in creamy tomato sauce",
    "category": "Curries",
    "price": "12.99",
    "image_url": "https://example.com/food1.jpg",
    "is_available": 1,
    "restaurant_name": "Urban Spice"
  },
  {
    "id": 11,
    "name": "Chicken Biryani",
    "description": "Fragrant rice with marinated chicken",
    "category": "Rice",
    "price": "14.50",
    "image_url": "https://example.com/food2.jpg",
    "is_available": 1,
    "restaurant_name": "Urban Spice"
  }
]
```

---

### 8. Create Food Item
**POST** `/api/foods`

Adds a new food item to restaurant menu.

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "restaurantId": 5,
  "name": "Paneer Butter Masala",
  "description": "Soft paneer in creamy tomato sauce",
  "category": "Curries",
  "price": 12.99,
  "imageUrl": "https://example.com/food.jpg",
  "isAvailable": true
}
```

**Response (201):**
```json
{
  "id": 45,
  "message": "Food item saved"
}
```

**Validation:**
- 404: Restaurant not found or no permission
- 400: Invalid price or missing fields

---

### 9. Update Food Item
**PUT** `/api/foods/:id`

Updates food item details.

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:** Same structure as Create Food Item

**Response (200):**
```json
{
  "message": "Food item updated"
}
```

---

### 10. Delete Food Item
**DELETE** `/api/foods/:id`

Removes a food item from menu.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Food item deleted"
}
```

---

## 📦 Order Management Endpoints

### 11. Get Seller's Orders
**GET** `/api/orders`

Retrieves all orders for the seller.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters (optional):**
- `status`: Filter by status (Pending, Accepted, Delivered, Cancelled)
- `limit`: Number of orders to return
- `offset`: Pagination offset

**Response (200):**
```json
[
  {
    "id": 101,
    "order_number": "#ORD-1001",
    "customer_name": "Riya Sharma",
    "total_amount": "34.99",
    "status": "Pending",
    "created_at": "2024-01-15 15:30:00"
  },
  {
    "id": 100,
    "order_number": "#ORD-1000",
    "customer_name": "Karan Patel",
    "total_amount": "59.50",
    "status": "Accepted",
    "created_at": "2024-01-15 14:20:00"
  }
]
```

---

### 12. Update Order Status
**PATCH** `/api/orders/:id/status`

Updates the status of an order.

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "Accepted"
}
```

**Allowed Status Values:**
- `Pending` - New order received
- `Accepted` - Order accepted by seller
- `Delivered` - Order completed
- `Cancelled` - Order cancelled

**Response (200):**
```json
{
  "message": "Order status updated"
}
```

**Error Responses:**
- 400: Invalid status value
- 404: Order not found or no permission

---

## 🧪 Testing with Postman

### Setup Postman Environment

1. **Create Environment Variable:**
   ```
   token: [JWT token from login response]
   baseUrl: http://localhost:5000
   ```

2. **Collection JSON (Import to Postman):**

```json
{
  "info": {
    "name": "Seller API",
    "description": "Seller Module API Endpoints"
  },
  "item": [
    {
      "name": "Register Seller",
      "request": {
        "method": "POST",
        "header": ["Content-Type: application/json"],
        "url": "{{baseUrl}}/api/seller/register",
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"John Doe\",\"email\":\"john@rest.com\",\"mobile\":\"9876543210\",\"password\":\"pass123\",\"restaurantName\":\"Urban Spice\",\"restaurantAddress\":\"123 Street\"}"
        }
      }
    },
    {
      "name": "Login Seller",
      "request": {
        "method": "POST",
        "header": ["Content-Type: application/json"],
        "url": "{{baseUrl}}/api/seller/login",
        "body": {
          "mode": "raw",
          "raw": "{\"identifier\":\"john@rest.com\",\"password\":\"pass123\"}"
        }
      }
    },
    {
      "name": "Get Dashboard",
      "request": {
        "method": "GET",
        "header": ["Authorization: Bearer {{token}}"],
        "url": "{{baseUrl}}/api/seller/dashboard"
      }
    },
    {
      "name": "Get Foods",
      "request": {
        "method": "GET",
        "header": ["Authorization: Bearer {{token}}"],
        "url": "{{baseUrl}}/api/foods"
      }
    },
    {
      "name": "Get Orders",
      "request": {
        "method": "GET",
        "header": ["Authorization: Bearer {{token}}"],
        "url": "{{baseUrl}}/api/orders"
      }
    }
  ]
}
```

---

## 🔄 Complete API Testing Flow

### 1. Register Seller
```bash
curl -X POST http://localhost:5000/api/seller/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Seller",
    "email": "seller@test.com",
    "mobile": "9999999999",
    "password": "password123",
    "restaurantName": "Test Restaurant",
    "restaurantAddress": "Test Address"
  }'
```

### 2. Login (Get Token)
```bash
curl -X POST http://localhost:5000/api/seller/login \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "seller@test.com",
    "password": "password123"
  }'
```
*Copy the `token` from response*

### 3. Create Restaurant
```bash
curl -X POST http://localhost:5000/api/restaurants \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "My Restaurant",
    "description": "Best food in town",
    "address": "123 Main St",
    "contactNumber": "9999999999",
    "cuisineType": "Indian",
    "openingTime": "10:00",
    "closingTime": "22:00",
    "isOpen": true,
    "isAvailable": true
  }'
```

### 4. Create Food Item
```bash
curl -X POST http://localhost:5000/api/foods \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "restaurantId": 1,
    "name": "Butter Chicken",
    "description": "Creamy tomato sauce chicken",
    "category": "Chicken",
    "price": 12.99,
    "isAvailable": true
  }'
```

### 5. Get Dashboard
```bash
curl -X GET http://localhost:5000/api/seller/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔍 Common API Errors

| Error | Status | Cause | Solution |
|-------|--------|-------|----------|
| Missing token | 401 | No Authorization header | Add `Authorization: Bearer {token}` |
| Invalid token | 403 | Token expired or invalid | Login again to get new token |
| Validation failed | 400 | Missing/invalid field | Check required fields in request |
| Not found | 404 | Resource doesn't exist | Verify ID and permissions |
| Already exists | 409 | Duplicate email/mobile | Use unique email/mobile |
| Server error | 500 | Backend exception | Check server logs |

---

## 📊 Rate Limiting (Recommended)

Add to backend index.js:
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);
```

---

## 🔐 Security Best Practices

1. **Always use HTTPS** in production
2. **Rotate JWT secret** regularly
3. **Validate all inputs** on backend
4. **Never log sensitive data** (passwords, tokens)
5. **Set CORS origins** to specific domains
6. **Implement rate limiting** to prevent abuse
7. **Use environment variables** for secrets

---

## 📝 Response Headers

All API responses include:
```
Content-Type: application/json
X-Content-Type-Options: nosniff
```

---

## 🚀 Next Steps

1. ✅ Test all endpoints with Postman
2. ✅ Verify JWT token validation
3. ✅ Test role-based access
4. ✅ Load test with multiple requests
5. ✅ Set up error logging
6. ✅ Deploy to staging
7. ✅ Final production deployment

---

**Happy testing! 🎯**
