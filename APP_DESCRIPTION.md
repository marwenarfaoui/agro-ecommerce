# 🌱 Agro E-Commerce Application - Complete Technical Description

## Executive Summary

**Agro E-Commerce** is a comprehensive, full-stack web and mobile e-commerce platform designed specifically for agricultural products. The application enables farmers and retailers to sell agricultural goods (vegetables, fruits, cereals, dairy products, and meats) to customers through a multi-channel platform including web and mobile applications.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Architecture](#architecture)
4. [Core Features](#core-features)
5. [Database Schema](#database-schema)
6. [API Endpoints](#api-endpoints)
7. [Project Structure](#project-structure)
8. [Setup and Installation](#setup-and-installation)
9. [Development Workflow](#development-workflow)
10. [Key Components](#key-components)
11. [Security & Authentication](#security--authentication)
12. [Payment Integration](#payment-integration)

---

## Project Overview

### Purpose
Create a complete agricultural e-commerce ecosystem where:
- **Farmers** can list and sell their products
- **Customers** can browse, purchase, and track orders
- **Admins** can manage users, products, and orders
- **Payment Processing** is handled securely via Stripe
- **Multi-platform Support** - Web (React) and Mobile (Flutter)

### Key Goals
✅ Provide a seamless shopping experience across web and mobile  
✅ Ensure secure payment processing  
✅ Manage inventory and orders effectively  
✅ Support role-based access (Customer, Farmer, Admin)  
✅ Enable email notifications for orders and updates  

---

## Technology Stack

### Backend
| Technology | Purpose | Version | Status |
|------------|---------|---------|--------|
| **Node.js** | Runtime environment | 18+ | ✅ Active |
| **Express.js** | Web framework | 4.18.2 | ✅ Active |
| **MongoDB** | NoSQL database | 8.2.7+ | ✅ Active |
| **Mongoose** | ODM (Object Document Mapper) | 7.5.0 | ✅ Active |
| **JWT (jsonwebtoken)** | Authentication tokens | 9.0.2 | ✅ Active |
| **bcryptjs** | Password hashing | 2.4.3 | ✅ Active |
| **Stripe** | Payment processing | 12.13.0 | ✅ Active |
| **Nodemailer** | Email service | 6.9.6 | ✅ Active |
| **Socket.io** | Real-time communication | 4.7.1 | ⏳ Not Implemented |
| **CORS** | Cross-origin requests | 2.8.5 | ✅ Active |

### Frontend (Web)
| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI library | 18.2.0 |
| **React Router** | Client-side routing | 6.14.0 |
| **Axios** | HTTP client | 1.4.0 |
| **Stripe.js** | Payment UI integration | 1.46.0 |
| **React-Stripe-js** | Stripe React components | 1.16.0 |

### Mobile (Flutter)
| Technology | Purpose | Version |
|------------|---------|---------|
| **Flutter** | Mobile framework | 2.19.0+ |
| **Provider** | State management | 6.0.0 |
| **http** | HTTP requests | 1.1.0 |
| **file_picker** | File selection | 8.1.2 |
| **intl** | Internationalization | 0.18.1 |

---

## Architecture

### Overall System Architecture
```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                          │
├──────────────────────────┬──────────────────────────────┤
│    React Web App         │     Flutter Mobile App        │
│  (components, pages,     │   (screens, providers,       │
│   contexts, services)    │    services, models)         │
└──────────────┬───────────┴──────────────┬────────────────┘
               │                          │
               └──────────────┬───────────┘
                              │ (HTTP REST API)
                              ▼
┌─────────────────────────────────────────────────────────┐
│              BACKEND API LAYER (Node.js/Express)        │
├─────────────────────────────────────────────────────────┤
│  Routes → Controllers → Services → Models (Mongoose)    │
│  • Authentication (JWT)                                 │
│  • Product Management                                   │
│  • Order Processing                                     │
│  • Payment Integration (Stripe)                         │
│  • Email Notifications                                  │
│  • Admin Management                                     │
└──────────────────────────┬──────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        ▼                  ▼                  ▼
    ┌────────────┐   ┌────────────┐   ┌─────────────┐
    │  MongoDB   │   │   Stripe   │   │  Nodemailer │
    │  Database  │   │  Payment   │   │    (SMTP)   │
    └────────────┘   └────────────┘   └─────────────┘
```

### MVC Pattern (Backend)
- **Models**: Mongoose schemas (User, Product, Order)
- **Views**: API responses (JSON)
- **Controllers**: Business logic (authController, productController, etc.)
- **Routes**: Endpoint definitions
- **Middleware**: Authentication, validation, error handling
- **Services**: External integrations (Stripe, Email)

---

## Core Features

### 1. **User Management**
- User registration and login
- Role-based access control (Customer, Farmer, Admin)
- Profile management with address information
- Password hashing with bcryptjs
- JWT-based authentication

### 2. **Product Management**
- Create, read, update, delete (CRUD) products
- Product categories (Vegetables, Fruits, Cereals, Dairy, Meats)
- Multiple unit types (kg, units, liters, pieces)
- Stock inventory tracking
- Product images and descriptions
- Product ratings and reviews
- Farmer-specific product listing

### 3. **Shopping Cart & Orders**
- Add/remove items from cart
- Persistent cart storage
- Order creation and tracking
- Order status management (pending, confirmed, shipped, delivered, cancelled)
- Order history per user
- Shipping address management

### 4. **Payment Processing**
- Stripe payment integration
- Payment intent creation
- Secure payment confirmation
- Payment status tracking (unpaid, paid, failed)
- Stripe webhook support for real-time updates

### 5. **Admin Dashboard**
- User management and role assignment
- Product moderation and management
- Order monitoring and status updates
- System analytics and reporting

### 6. **Notifications**
- Email notifications via Nodemailer
- Order confirmation emails
- Shipping updates
- User registration confirmations

---

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (hashed, required),
  phone: String,
  role: String (customer | farmer | admin),
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  avatar: String (URL),
  createdAt: Date (default: now)
}
```

### Product Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  category: String (légumes | fruits | céréales | produits_laitiers | viandes),
  price: Number (required, min: 0),
  unit: String (kg | unité | litre | pièce),
  stock: Number (required, min: 0),
  imageUrl: String,
  description: String,
  farmerId: ObjectId (ref: User),
  rating: Number (0-5),
  reviews: [{
    userId: ObjectId,
    comment: String,
    rating: Number,
    createdAt: Date
  }],
  createdAt: Date (default: now),
  updatedAt: Date
}
```

### Order Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, required),
  items: [{
    productId: ObjectId,
    productName: String,
    price: Number,
    quantity: Number,
    unit: String
  }],
  totalAmount: Number (required, min: 0),
  status: String (pending | confirmed | shipped | delivered | cancelled),
  paymentStatus: String (unpaid | paid | failed),
  stripePaymentIntentId: String,
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String,
    phone: String
  },
  notes: String,
  createdAt: Date (default: now),
  updatedAt: Date
}
```

---

## API Endpoints

### Authentication Routes (`/api/auth`)
```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login user (returns JWT)
POST   /api/auth/logout            Logout user
POST   /api/auth/refresh-token     Refresh JWT token
GET    /api/auth/me                Get current user profile
```

### Product Routes (`/api/products`)
```
GET    /api/products               Get all products (with filters)
GET    /api/products/:id           Get product by ID
GET    /api/products/category/:cat Get products by category
POST   /api/products               Create new product (auth required)
PUT    /api/products/:id           Update product (auth required)
DELETE /api/products/:id           Delete product (auth required)
POST   /api/products/:id/review    Add review to product (auth required)
GET    /api/products/:id/reviews   Get product reviews
```

### Order Routes (`/api/orders`)
```
POST   /api/orders                 Create new order (auth required)
GET    /api/orders                 Get user's orders (auth required)
GET    /api/orders/:id             Get order details (auth required)
PUT    /api/orders/:id             Update order status (auth required)
DELETE /api/orders/:id             Cancel order (auth required)
```

### Payment Routes (`/api/payments`)
```
POST   /api/payments/create-payment-intent   Create Stripe payment intent
POST   /api/payments/confirm                 Confirm payment
POST   /api/payments/webhook                 Stripe webhook endpoint
GET    /api/payments/order/:id               Get payment status
```

### Admin Routes (`/api/admin`)
```
GET    /api/admin/users            Get all users
PUT    /api/admin/users/:id        Update user role/info
DELETE /api/admin/users/:id        Delete user
GET    /api/admin/orders           Get all orders
PUT    /api/admin/orders/:id       Update order status
GET    /api/admin/analytics        Get system analytics
```

### Health Check
```
GET    /api/health                 Check API status
```

---

## Project Structure

### Root Level
```
Ecomerce app/
├── README.md                      # Project documentation
├── APP_DESCRIPTION.md             # This file
├── start-dev.cmd / .ps1           # Windows scripts to start all services
├── stop-dev.cmd / .ps1            # Windows scripts to stop all services
├── backend/                       # Node.js/Express API
├── frontend/                      # React web application
├── flutter_app/                   # Flutter mobile app (Android/iOS)
├── flutter_app_windows/           # Flutter Windows desktop app
└── agro_ecommerce_temp/           # Flutter temporary template
```

### Backend Structure
```
backend/
├── server.js                      # Express server entry point
├── package.json                   # Dependencies and scripts
├── seed.js                        # Database seeding script
├── .env                           # Environment variables (not in git)
└── src/
    ├── config/                    # Configuration files
    ├── models/                    # Mongoose schemas
    │   ├── User.js
    │   ├── Product.js
    │   └── Order.js
    ├── controllers/               # Business logic
    │   ├── authController.js
    │   ├── productController.js
    │   ├── orderController.js
    │   ├── paymentController.js
    │   └── adminController.js
    ├── routes/                    # API route definitions
    │   ├── authRoutes.js
    │   ├── productRoutes.js
    │   ├── orderRoutes.js
    │   ├── paymentRoutes.js
    │   └── adminRoutes.js
    ├── middleware/                # Express middleware
    │   ├── auth.js                # JWT authentication
    │   └── admin.js               # Admin authorization
    └── services/                  # External service integrations
        ├── stripeService.js       # Stripe payment processing
        └── emailService.js        # Nodemailer email sending
```

### Frontend (React) Structure
```
frontend/
├── package.json
├── public/
│   └── index.html
└── src/
    ├── App.js                     # Main App component
    ├── App.css                    # Global styles
    ├── index.js                   # React entry point
    ├── index.css                  # Global CSS
    ├── components/                # Reusable UI components
    │   ├── Header.js
    │   ├── Footer.js
    │   ├── ProductCard.js
    │   ├── CartItem.js
    │   └── ...
    ├── pages/                     # Page components
    │   ├── HomePage.js
    │   ├── ProductPage.js
    │   ├── CartPage.js
    │   ├── CheckoutPage.js
    │   ├── OrdersPage.js
    │   ├── LoginPage.js
    │   ├── RegisterPage.js
    │   └── ...
    ├── contexts/                  # React Context API
    │   ├── CartContext.js
    │   ├── AuthContext.js
    │   └── ...
    └── services/                  # API services
        ├── authService.js
        ├── productService.js
        ├── orderService.js
        └── paymentService.js
```

### Flutter Structure
```
flutter_app/
├── pubspec.yaml                   # Flutter dependencies
├── lib/
│   ├── main.dart                  # App entry point
│   ├── models/                    # Data models
│   │   ├── User.dart
│   │   ├── Product.dart
│   │   ├── Order.dart
│   │   └── ...
│   ├── screens/                   # App screens/pages
│   │   ├── HomeScreen.dart
│   │   ├── ProductDetailScreen.dart
│   │   ├── CartScreen.dart
│   │   ├── CheckoutScreen.dart
│   │   ├── LoginScreen.dart
│   │   ├── OrdersScreen.dart
│   │   └── ...
│   ├── providers/                 # State management
│   │   ├── products_provider.dart
│   │   ├── cart_provider.dart
│   │   ├── auth_provider.dart
│   │   ├── favorites_provider.dart
│   │   ├── orders_provider.dart
│   │   └── ...
│   ├── services/                  # API services
│   │   ├── api_service.dart
│   │   └── ...
│   └── widgets/                   # Custom widgets
│       ├── ProductTile.dart
│       ├── CartItemWidget.dart
│       └── ...
├── android/                       # Android-specific config
├── ios/                           # iOS-specific config
├── windows/                       # Windows desktop config
└── test/
    └── widget_test.dart
```

---

## Setup and Installation

### Prerequisites
- **Node.js**: v18 or higher
- **MongoDB**: v8.2.7 or higher (local instance or cloud)
- **Flutter SDK**: (optional, for mobile development)
- **npm**: Comes with Node.js
- **Git**: For version control

### Environment Configuration

#### Backend (.env file)
Create `backend/.env`:
```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/agro_ecommerce

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Email (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password
EMAIL_FROM=noreply@agroecommerce.com
```

#### Frontend (.env file)
Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_your_stripe_publishable_key
```

### Installation Steps

#### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
# Server will run on http://localhost:5000
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
# App will run on http://localhost:3000
```

#### 3. Flutter Mobile Setup
```bash
cd flutter_app
flutter pub get
flutter run
# Select device (Android emulator, iOS simulator, or physical device)
```

---

## Development Workflow

### Starting the Application

#### Windows Batch Script
```bash
start-dev.cmd
# Starts: MongoDB, Backend, Frontend, Flutter
```

#### Windows PowerShell Script
```powershell
.\start-dev.ps1
# Same as above with PowerShell
```

### Stopping the Application
```bash
stop-dev.cmd    # or stop-dev.ps1
```

### Manual Development Startup

**Terminal 1 - MongoDB:**
```bash
mongod
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm start
```

**Terminal 4 - Flutter (optional):**
```bash
cd flutter_app
flutter run
```

---

## Key Components

### Authentication System
- **JWT-based**: Tokens issued upon login
- **Middleware**: `auth.js` middleware protects routes
- **Password Security**: bcryptjs hashing with salt rounds
- **Token Expiry**: Configurable expiration time
- **Role-based Access**: Different permissions for Customer, Farmer, Admin

### Shopping Cart
- **State Management**: 
  - React: Context API
  - Flutter: Provider state management
- **Persistence**: Local storage (React) / SharedPreferences (Flutter)
- **Operations**: Add, remove, update quantity, clear cart

### Order Processing
1. User creates order from cart items
2. Order status: pending → confirmed → shipped → delivered
3. Payment processed via Stripe
4. Confirmation email sent to user
5. Admin can update order status

### Favorites/Wishlist
- Users can favorite products (Flutter)
- Saved in provider state
- Quick re-order from favorites

### Product Search & Filtering
- Filter by category
- Filter by price range
- Search by product name
- Sort by rating, price, etc.

---

## Security & Authentication

### Password Security
- Passwords hashed using bcryptjs (10 salt rounds)
- Never stored in plaintext
- Compared using bcryptjs.compare() during login

### JWT Authentication
- **Flow**: 
  1. User logs in with email/password
  2. Backend validates credentials
  3. JWT token generated and returned
  4. Client stores token (localStorage/SharedPreferences)
  5. Token sent in Authorization header for protected requests
  6. Middleware verifies token on each request

### CORS Configuration
- Backend configured to accept requests from frontend URL
- Prevents unauthorized cross-origin requests

### Role-Based Authorization
- **Customer**: Can view products, create orders, manage own orders
- **Farmer**: Can create/manage own products, view orders for their products
- **Admin**: Full system access, user management, all orders/products

---

## Payment Integration

### Stripe Integration
1. **Payment Intent Creation**:
   - Frontend requests payment intent from backend
   - Backend creates intent via Stripe API
   - Client secret returned to frontend

2. **Payment Confirmation**:
   - Frontend collects card details
   - Stripe.js tokenizes card data
   - Backend confirms payment intent
   - Order status updated based on payment result

3. **Webhook Handling**:
   - Stripe sends webhook events to backend
   - Backend updates payment status
   - Order status automatically updated

### Payment States
- **Unpaid**: Order created, awaiting payment
- **Paid**: Payment successful, order confirmed
- **Failed**: Payment declined or failed

---

## Monitoring & Debugging

### Backend Logging
- Console logs for database connections
- Error logging for failed operations
- Request/response logging can be added

### Frontend Debugging
- React DevTools browser extension
- Console errors and warnings
- Network tab for API calls

### Mobile Debugging
- Flutter DevTools
- Logcat for Android
- Xcode Console for iOS

---

## Future Enhancements

Potential features for future development:
- [ ] Real-time notifications using Socket.io *(Socket.io package is installed but not yet implemented)*
- [ ] Product recommendation engine
- [ ] Advanced search with Elasticsearch
- [ ] Multi-language support (i18n)
- [ ] Push notifications for mobile
- [ ] Social login (Google, Facebook)
- [ ] Inventory management dashboard
- [ ] Analytics and reporting
- [ ] Mobile payment methods (Apple Pay, Google Pay)
- [ ] Geolocation-based product search

---

## Troubleshooting

### MongoDB Connection Issues
```
Error: connect ECONNREFUSED 127.0.0.1:27017
Solution: Ensure MongoDB is running → mongod
```

### Stripe Keys Not Working
```
Error: Invalid API key
Solution: Check STRIPE_SECRET_KEY in .env file
```

### CORS Errors
```
Error: Access to XMLHttpRequest blocked by CORS
Solution: Check CORS configuration in backend server.js
```

### Flutter Build Issues
```
Solution: Run flutter pub get and flutter clean before rebuilding
```

---

## Team & Support

For issues or questions about the application:
1. Check existing documentation
2. Review error logs and console messages
3. Test with sample data using seed.js
4. Verify environment variables are correctly set

---

**Last Updated**: May 2026  
**Version**: 1.0.0  
**Status**: Active Development
