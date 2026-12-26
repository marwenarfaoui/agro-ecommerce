# 🌱 Agro ECommerce — Full-Stack Application

A complete e-commerce application for agricultural products with **Backend API (Node.js)**, **Frontend Web (React)**, and **Mobile App (Flutter)**.

## 📋 Project Structure

```
agro-ecommerce/
├── backend/                 → Node.js + Express API
│   ├── src/
│   │   ├── models/         → MongoDB Schemas
│   │   ├── routes/         → API Endpoints
│   │   ├── controllers/    → Business Logic
│   │   ├── services/       → External Services (Stripe, Email)
│   │   └── middleware/     → Auth, Validation
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/                → React Web Application
│   ├── src/
│   │   ├── components/     → UI Components
│   │   ├── pages/          → Page Components
│   │   ├── contexts/       → Cart Context API
│   │   ├── services/       → API Calls
│   │   └── App.js
│   ├── package.json
│   └── .env
└── flutter_app/             → Flutter Mobile Application
    ├── lib/
    │   ├── models/         → Data Models
    │   ├── services/       → API Service
    │   ├── providers/      → State Management
    │   ├── screens/        → App Screens
    │   └── main.dart
    └── pubspec.yaml
```

## 🚀 Quick Start

### **Prerequisites**
- ✅ Node.js v18+ (installed)
- ✅ MongoDB v8.2.7 (installed)
- npm (comes with Node.js)
- Flutter SDK (optional, for mobile)

---

## 1️⃣ Backend Setup

```bash
cd backend
npm install
```

**Configure .env file:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/agro_ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_in_production
STRIPE_SECRET_KEY=sk_test_your_stripe_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password
NODE_ENV=development
```

**Start MongoDB (if not running):**
```bash
mongod
```

**Start the backend:**
```bash
npm run dev    # Development mode with nodemon
npm start      # Production mode
```

Backend will be available at: `http://localhost:5000`

**API Endpoints:**
```
POST   /api/auth/register           → Register new user
POST   /api/auth/login              → Login user
GET    /api/products                → Get all products
GET    /api/products/:id            → Get product by ID
POST   /api/products                → Create product (auth required)
POST   /api/orders                  → Create order (auth required)
GET    /api/orders                  → Get user orders (auth required)
GET    /api/orders/:id              → Get order details (auth required)
POST   /api/payments/create-payment-intent → Create Stripe payment (auth required)
POST   /api/payments/confirm        → Confirm payment (auth required)
GET    /api/health                  → Health check
```

---

## 2️⃣ Frontend Setup

```bash
cd frontend
npm install
```

**Configure .env file:**
```env
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here
```

**Start the development server:**
```bash
npm start
```

Frontend will be available at: `http://localhost:3000`

**Features:**
- 🏠 Home page with product catalog
- 🛒 Shopping cart with Context API
- 💳 Stripe payment integration
- 📧 Order confirmation emails
- 📱 Responsive design

---

## 3️⃣ Flutter Mobile Setup

**Install Flutter dependencies:**
```bash
cd flutter_app
flutter pub get
```

**Run on Android Emulator:**
```bash
flutter run
```

**Run on iOS Simulator:**
```bash
flutter run -d ios
```

**Features:**
- 📱 Native mobile UI
- 🏪 Product browsing
- 🛒 Shopping cart with Provider state management
- 📦 Order management
- 🔄 Real-time cart updates

---

## 🔑 Getting Stripe Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Sign up or log in
3. Go to **Developers** → **API Keys**
4. Copy your **Secret Key** and **Publishable Key**
5. Use them in `.env` files

**For testing, use Stripe test cards:**
```
Card Number: 4242 4242 4242 4242
Expiry: 12/25
CVC: 123
```

---

## 📧 Gmail Setup for Email Notifications

1. Enable 2-factor authentication on your Gmail account
2. Create an **App Password**:
   - Go to **myaccount.google.com**
   - Select **Security**
   - Find **App passwords** (appears only if 2FA is enabled)
   - Select **Mail** and **Windows Computer**
   - Copy the generated password
3. Use this password in `.env` as `EMAIL_PASS`

---

## 🗄️ Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: 'customer' | 'farmer' | 'admin',
  address: { street, city, state, zipCode, country },
  avatar: String
}
```

### Product
```javascript
{
  name: String,
  category: 'légumes' | 'fruits' | 'céréales' | 'produits_laitiers' | 'viandes',
  price: Number,
  unit: 'kg' | 'unité' | 'litre' | 'pièce',
  stock: Number,
  imageUrl: String,
  description: String,
  farmerId: ObjectId (ref: User),
  rating: Number (0-5),
  createdAt: Date
}
```

### Order
```javascript
{
  userId: ObjectId (ref: User),
  items: [{ productId, productName, price, quantity, unit }],
  totalAmount: Number,
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled',
  paymentStatus: 'unpaid' | 'paid' | 'failed',
  stripePaymentIntentId: String,
  shippingAddress: { street, city, state, zipCode, country, phone },
  createdAt: Date
}
```

---

## 🔐 Authentication Flow

1. User registers/logs in via `/api/auth/register` or `/api/auth/login`
2. Backend returns JWT token
3. Frontend/App stores token in localStorage/SharedPreferences
4. Token is sent in **Authorization header** for protected routes
5. Backend validates token using JWT_SECRET

---

## 💳 Payment Flow

1. **Frontend/App** calculates cart total
2. Requests **Payment Intent** from backend
3. Backend creates Stripe PaymentIntent with `amount` and `currency`
4. Returns `clientSecret` to frontend
5. Frontend completes payment using `@stripe/react-stripe-js` or Stripe Flutter SDK
6. On success, confirm payment via `/api/payments/confirm`
7. Order status updated to "confirmed"
8. Confirmation email sent to user

---

## 🛠️ Development Tips

### Backend
- Use **Postman** or **Insomnia** to test API endpoints
- Check MongoDB with **MongoDB Compass** on `localhost:27017`
- Logs are printed to console in development mode

### Frontend
- React DevTools browser extension for debugging
- Redux DevTools if using Redux (currently using Context API)
- CSS modules or Tailwind can be added

### Flutter
- Use `flutter doctor` to check dependencies
- Run `flutter run -v` for verbose logs
- Hot reload: Press `r` in terminal while running

---

## 📱 Design Reference

This app follows the design from [Online Groceries App UI](https://www.figma.com/design/OOKHTo7XS7ruvFlevrxwfu/Online-Groceries-App-UI--Community-)

---

## 📝 Environment Variables Summary

| File | Variables |
|------|-----------|
| `backend/.env` | PORT, MONGO_URI, JWT_SECRET, STRIPE_*, EMAIL_* |
| `frontend/.env` | REACT_APP_STRIPE_PUBLISHABLE_KEY |

---

## 🚀 Deployment

### Backend (Node.js)
- **Railway**, **Render**, or **Heroku**
- Connect MongoDB Atlas
- Set environment variables

### Frontend (React)
- **Vercel** (recommended) or **Netlify**
- `npm run build` creates optimized build
- Deploy the `build/` folder

### Flutter (Mobile)
- `flutter build apk` for Android
- `flutter build ios` for iOS
- Upload to Google Play or Apple App Store

---

## 📞 Support

For issues or questions, check:
- Backend logs: `npm run dev` output
- Frontend console: Browser DevTools
- MongoDB: Connection string and data

---

**Happy coding! 🌱**
