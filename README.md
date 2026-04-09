# 🍕 The Pizza Garden

A full-stack **Pizza Ordering and Management System** featuring real-time inventory management, secure admin dashboard, and seamless online ordering experience for customers.

---

## 📋 Executive Summary

**The Pizza Garden** is a comprehensive web-based pizza ordering platform built with modern web technologies. It provides customers with an intuitive interface to browse menus, customize orders, and manage their shopping cart, while offering administrators powerful tools to manage inventory, track orders, and analyze business metrics. The platform leverages Firebase for authentication, MongoDB for persistent data storage, and React with Vite for a responsive frontend experience.

**Key Value Propositions:**
- 🎯 Streamlined customer ordering experience
- 👨‍💼 Powerful admin management dashboard
- 🔒 Multi-layer security implementation
- 📊 Real-time order tracking and analytics
- 💳 Complete checkout workflow
- 🔄 Persistent cart management with localStorage

---

## 🎯 Product Purpose

The Pizza Garden serves as a **complete pizza restaurant management platform** that:

1. **For Customers:** Provides an easy-to-use interface to browse menus, select items, customize orders, manage cart, and complete purchases
2. **For Administrators:** Offers comprehensive dashboard to manage inventory, view orders, analyze sales metrics, and maintain user roles
3. **For Business:** Enables efficient order processing, inventory tracking, and customer relationship management

---

## 🔧 Core Behaviors

### Customer Experience Behaviors
- **Menu Browsing:** Customers can explore 18+ food categories with dynamic filtering and real-time search
- **Cart Management:** Persistent shopping cart stored in localStorage with add, remove, and quantity management
- **Order Customization:** Size selection (8", 10", 12", 14") for pizzas and personalized preferences
- **Checkout Process:** Streamlined checkout flow with order confirmation and receipt generation
- **Review System:** Customers can view 5-star reviews from other customers

### Administrator Behaviors
- **Admin Authentication:** Role-based access control with Firebase + backend verification
- **Inventory Management:** Create, read, update, delete menu items with price and discount management
- **Order Tracking:** Real-time monitoring of all customer orders with status updates
- **User Management:** View all users, assign admin roles, and manage user permissions
- **Analytics Dashboard:** View key metrics including total orders, revenue, and user count
- **Ban User Function:** Ability to restrict specific users from placing orders

### System Behaviors
- **Loading States:** Displays animated loading screens during data fetching
- **Error Handling:** User-friendly error messages and validation feedback
- **Session Persistence:** Maintains cart across browser sessions
- **Real-time Updates:** Dynamic data fetching using React Query for optimal performance

---

## 🔐 Authentication and Session Behavior

### Authentication System Flow

```
User Registration/Login
    ↓
Firebase Authentication (Email/Password or Google)
    ↓
Backend Verification & User Role Check
    ↓
Auth Token Generation
    ↓
Context State Management (AuthContext)
    ↓
Role-based Route Protection
```

### Authentication Features

| Aspect | Implementation |
|--------|----------------|
| **Authentication Provider** | Firebase (Google & Email-Password) |
| **Session Management** | React Context API + localStorage |
| **Token Handling** | Firebase ID Tokens |
| **State Persistence** | onAuthStateChanged listener |
| **Loading States** | Loading flag with UI indicators |
| **Logout Mechanism** | signOut() with context cleanup |

### Session Behavior
- User authentication state persists across page refreshes
- Loading screen displays during auth verification (max 3 seconds)
- User information accessible globally via AuthContext
- Session ends when user logs out or token expires
- Cart persists independently of auth session via localStorage

---

## 🛣️ Route and Access Behavior

### Public Routes (No Authentication Required)
| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Landing page with featured items, hot deals, reviews |
| `/menu` | Menu | Browse all menu items with category filtering |
| `/hot-deals` | HotDeals | View special promotional offers |
| `/reviews` | Reviews | Customer testimonials and ratings |
| `/about` | AboutUs | Restaurant information and story |
| `/cart` | Cart | Shopping cart review and management |
| `/checkout` | Checkout | Order finalization and payment |

### Protected Routes (Authentication Required)
| Route | Component | Protection Level | Purpose |
|-------|-----------|------------------|---------|
| `/admin/dashboard` | AdminDashboard | Admin-only | Dashboard overview, analytics |
| `/admin/manage-menu` | AdminDashboard (tab) | Admin-only | Menu item management |
| `/admin/manage-users` | AdminDashboard (tab) | Admin-only | User management |
| `/admin/manage-orders` | AdminDashboard (tab) | Admin-only | Order tracking |

### Access Control Layers

**Layer 1: Route Protection (AdminRoute Component)**
```javascript
- Check if user is logged in
- Check if user has admin role
- Block URL manipulation attacks
- Show loading state during verification
```

**Layer 2: Component-Level Security**
```javascript
- Double-check admin status in useEffect
- Validate auth state before rendering
- Log unauthorized access attempts
- Force redirect if checks fail
```

**Layer 3: Backend API Protection**
```javascript
- Verify admin email on API requests
- Check user role in database
- Reject unauthorized API calls
- Return 403 Forbidden for non-admin access
```

---

## ✨ All Features In This Project

### 👥 Customer Features
- ✅ User registration and authentication (Firebase)
- ✅ Google OAuth integration
- ✅ Persistent shopping cart with localStorage
- ✅ Menu browsing with 18+ categories
- ✅ Dynamic search functionality across menu items
- ✅ Size and customization options for items
- ✅ Add to cart with quantity management
- ✅ Real-time cart total calculation
- ✅ Checkout workflow
- ✅ View customer reviews (5-star ratings)
- ✅ Hot deals and special offers section
- ✅ About Us page
- ✅ Admin restrictions (admins cannot add items to cart)

### 👨‍💼 Admin Features
- ✅ Admin dashboard with overview metrics
- ✅ Menu management (CRUD operations)
- ✅ User management and role assignment
- ✅ Order management and tracking
- ✅ View all customers and their details
- ✅ Ban/restrict user functionality
- ✅ Analytics dashboard with key metrics:
  - Total users count
  - Total orders count
  - Total revenue calculation
  - Admin count
- ✅ Logout from admin session
- ✅ Real-time data updates

### 🎨 UI/UX Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Animated loading screens
- ✅ Gradient UI elements
- ✅ Toast notifications (react-toastify)
- ✅ Modal dialogs (sweetalert2)
- ✅ Icon system (react-icons)
- ✅ Tailwind CSS styling with DaisyUI
- ✅ Smooth transitions and animations
- ✅ Empty state displays
- ✅ Loading spinners with pizza emoji

### 🔒 Security Features
- ✅ Multi-layer authentication
- ✅ Role-based access control (RBAC)
- ✅ Protected admin routes
- ✅ Backend API verification
- ✅ Email-based admin verification
- ✅ Session timeout handling
- ✅ XSS protection via React
- ✅ CORS configuration

### 📊 Data Management Features
- ✅ MongoDB database integration
- ✅ RESTful API endpoints
- ✅ Data validation and sanitization
- ✅ Real-time data synchronization
- ✅ React Query for server state management
- ✅ Axios for HTTP requests

---

## 📦 Feature Inventory

### Frontend Dependencies
```
Core:
  - react@19.2.0 - UI library
  - react-router-dom@7.10.1 - Routing
  - react-dom@19.2.0 - React rendering

APIs & Data:
  - axios@1.13.2 - HTTP client
  - @tanstack/react-query@5.90.12 - Server state management
  - firebase@12.6.0 - Authentication & config

UI & Styling:
  - tailwindcss@4.1.17 - Utility CSS framework
  - @tailwindcss/vite@4.1.17 - Vite integration
  - daisyui@5.5.8 - Component library
  - react-icons@5.5.0 - Icon library
  - react-toastify@11.0.5 - Toast notifications
  - sweetalert2@11.26.4 - Modal alerts

Storage & Utilities:
  - localforage@1.10.0 - LocalStorage wrapper
  - sort-by@1.2.0 - Array sorting utility
  - match-sorter@8.2.0 - Fuzzy matching
```

### Backend Dependencies
```
Core:
  - express@5.2.1 - Web framework
  - mongodb@7.0.0 - Database driver
  - cors@2.8.6 - CORS middleware
  - dotenv@17.2.3 - Environment variables

Dev:
  - nodemon@3.1.11 - Hot reload
```

### Database Collections
```
- menu: Pizza items with prices, sizes, images
- orders: Customer orders with details
- HotDeals: Promotional offers
- Users: User profiles and roles
- reviews: Customer reviews and ratings
```

---

## 🏗️ Architecture

### Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                   CLIENT LAYER (React)                   │
│                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │   Pages     │  │ Components  │  │   Contexts  │     │
│  │             │  │             │  │             │     │
│  │ • Home      │  │ • Navbar    │  │ • AuthCtx   │     │
│  │ • Menu      │  │ • Footer    │  │ • CartCtx   │     │
│  │ • Cart      │  │ • Cart      │  │             │     │
│  │ • Admin     │  │ • Modal     │  │             │     │
│  └─────────────┘  └─────────────┘  └─────────────┘     │
│                                                           │
│  ┌─────────────────────────────────────────────────┐    │
│  │              Service Layer                       │    │
│  │  • Axios (HTTP requests)                        │    │
│  │  • React Query (State management)               │    │
│  │  • Firebase Auth (Authentication)               │    │
│  └─────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                            ↓ (HTTPS)
┌─────────────────────────────────────────────────────────┐
│                  API LAYER (Express.js)                  │
│                                                           │
│  ┌─────────────────────────────────────────────────┐    │
│  │           REST API Endpoints                     │    │
│  │  GET    /menu - Get all menu items              │    │
│  │  GET    /menu/:id - Get specific item           │    │
│  │  POST   /menu - Create menu item (admin)        │    │
│  │  PUT    /menu/:id - Update menu item (admin)    │    │
│  │  DELETE /menu/:id - Delete menu item (admin)    │    │
│  │  GET    /orders - Get all orders (admin)        │    │
│  │  POST   /orders - Create new order              │    │
│  │  GET    /users - Get all users (admin)          │    │
│  │  GET    /hotdeals - Get hot deals              │    │
│  │  GET    /reviews - Get customer reviews        │    │
│  └─────────────────────────────────────────────────┘    │
│                                                           │
│  ┌─────────────────────────────────────────────────┐    │
│  │         Middleware & Auth Verification           │    │
│  │  • CORS handler                                 │    │
│  │  • Body parser (JSON)                           │    │
│  │  • Admin verification middleware                │    │
│  └─────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
                            ↓ (TCP/IP)
┌─────────────────────────────────────────────────────────┐
│                   DATA LAYER (MongoDB)                   │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │  menu    │  │ orders   │  │ HotDeals │              │
│  ├──────────┤  ├──────────┤  ├──────────┤              │
│  │ • Items  │  │ • Order  │  │ • Offer  │              │
│  │ • Prices │  │ • User   │  │ • Prices │              │
│  │ • Images │  │ • Items  │  │ • Discount│             │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                           │
│  ┌──────────┐  ┌──────────┐                            │
│  │ Users    │  │ reviews  │                            │
│  ├──────────┤  ├──────────┤                            │
│  │ • Email  │  │ • Rating │                            │
│  │ • Role   │  │ • Text   │                            │
│  │ • Status │  │ • User   │                            │
│  └──────────┘  └──────────┘                            │
└─────────────────────────────────────────────────────────┘

External Services:
├── Firebase (Authentication & Authorization)
└── Firebase Firestore (Optional real-time sync)
```

### Component Architecture

```
MainLayout
├── Navbar
├── Router Outlet (Dynamic Page)
│   ├── Home
│   ├── Menu
│   ├── Cart
│   ├── Checkout
│   ├── AdminDashboard (Protected)
│   └── Reviews/About
└── Footer

State Management:
├── AuthContext (User & Auth state)
├── CartContext (Shopping cart state)
└── useMenu, useOrders, useUsers hooks (Data fetching)
```

---

## 📁 Project Structure

```
The_Pizza_Garden/
│
├── 📄 README.md                          # Project documentation
├── 📄 package.json                       # Frontend dependencies
├── 📄 vite.config.js                     # Vite configuration
├── 📄 eslint.config.js                   # ESLint configuration
├── 📄 index.html                         # HTML entry point
│
├── 📁 public/                            # Static assets
│
├── 📁 src/                               # Frontend source
│   ├── 📄 main.jsx                       # React entry point
│   ├── 📄 App.jsx                        # Main App component
│   ├── 📄 App.css                        # Global styles
│   ├── 📄 index.css                      # Base styles
│   │
│   ├── 📁 assets/                        # Images, icons, media
│   │
│   ├── 📁 Components/                    # React components
│   │   ├── AboutUs/
│   │   │   ├── AboutUs.jsx
│   │   │   └── AboutUs.css
│   │   ├── AddToCartModal/
│   │   │   ├── AddToCartModal.jsx
│   │   │   └── AddToCartModal.css
│   │   ├── AdminDashboard/
│   │   │   ├── AdminDashboard.jsx        # Main admin panel
│   │   │   └── AdminDashboard.css
│   │   ├── Cart/
│   │   │   ├── Cart.jsx
│   │   │   └── Cart.css
│   │   ├── Checkout/
│   │   │   ├── Checkout.jsx
│   │   │   └── Checkout.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── HotDeals/
│   │   │   ├── HotDeals.jsx
│   │   │   └── HotDeals.css
│   │   ├── LoadingScreen/
│   │   │   ├── LoadingScreen.jsx
│   │   │   └── LoadingScreen.css
│   │   ├── Login/
│   │   │   └── Login.jsx
│   │   ├── Menu/
│   │   │   ├── Menu.jsx
│   │   │   └── Menu.css
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── Reviews/
│   │   │   ├── Reviews.jsx
│   │   │   └── Reviews.css
│   │
│   ├── 📁 Context/                       # Context API providers
│   │   └── CartContext.jsx               # Shopping cart state
│   │
│   ├── 📁 context/                       # Additional contexts
│   │
│   ├── 📁 provider/                      # Auth provider
│   │   └── AuthProvider.jsx              # Firebase auth context
│   │
│   ├── 📁 firebase/                      # Firebase config
│   │   └── firebase.config.js
│   │
│   ├── 📁 Hooks/                         # Custom React hooks
│   │   ├── useAdmin.jsx                  # Check admin status
│   │   ├── useAxiosPublic.jsx            # Axios instance
│   │   ├── useHotDeals.jsx               # Fetch hot deals
│   │   ├── useMenu.jsx                   # Fetch menu items
│   │   ├── useOrders.jsx                 # Fetch orders
│   │   ├── useReviews.jsx                # Fetch reviews
│   │   └── useUsers.jsx                  # Fetch users
│   │
│   ├── 📁 Layout/                        # Layout components
│   │   ├── MainLayout.jsx
│   │   └── MainLayout.css
│   │
│   └── 📁 routes/                        # Route protection
│       └── AdminRoute.jsx                # Protected admin route
│
├── 📁 The-Pizza-Garden-Backend/          # Backend server
│   ├── 📄 index.js                       # Express server
│   ├── 📄 package.json                   # Backend dependencies
│   ├── 📄 .env                           # Environment variables (gitignored)
│   └── 📂 routes/ (optional)             # API route modules
│
├── 📄 combo-offers.json                  # Combo offer data
├── 📄 special-combo-offers.json          # Special offers data
├── 📄 SECURITY_DOCUMENTATION.md          # Security guide
├── 📄 ADMIN_DASHBOARD_GUIDE.md           # Admin dashboard docs
└── 📄 ADMIN_SETUP_GUIDE.md               # Admin setup guide
```

---

## 🚀 How It Works

### 1. **User Registration & Authentication**
```
┌─────────────────────────────────────────┐
│ User visits home page                    │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Clicks "Sign In" / "Sign Up"             │
└──────────────┬──────────────────────────┘
               ↓ (Firebase Modal appears)
┌─────────────────────────────────────────┐
│ Enter Email & Password or use Google     │
│ Firebase authenticates credentials       │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ onAuthStateChanged() listener detects    │
│ new user and updates AuthContext         │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ User data stored in MongoDB Users        │
│ collection with default role="user"      │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ User redirected to Home/Menu page        │
│ Auth state now available globally        │
└─────────────────────────────────────────┘
```

### 2. **Menu Browsing Flow**
```
┌─────────────────────────────────────────┐
│ User navigates to /menu page             │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ useMenu() hook fetches from /menu API    │
│ React Query caches the data              │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Categories display: "All", "Pizza",      │
│ "Pasta", "Burger", etc.                  │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ User selects category → filters items    │
│ or uses search → fuzzy matches items     │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ User clicks "Add to Cart" on an item     │
│ Opens AddToCartModal for customization   │
└─────────────────────────────────────────┘
```

### 3. **Shopping Cart Management**
```
┌─────────────────────────────────────────┐
│ AddToCartModal opens                     │
│ Displays item details & size options     │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ User selects size & quantity             │
│ Clicks "Add to Cart"                     │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ addToCart() function called              │
│ Item added to CartContext state          │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ useEffect() saves cart to localStorage   │
│ Cart persists across page refreshes      │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Toast notification shows "Added!"        │
│ Navbar cart count updates (↑)            │
└─────────────────────────────────────────┘
```

### 4. **Checkout Process**
```
┌─────────────────────────────────────────┐
│ User navigates to /cart                  │
│ Views all items with quantities          │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Can increase/decrease qty or remove      │
│ Cart total updates in real-time          │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Clicks "Proceed to Checkout"             │
│ Navigates to /checkout page              │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Checkout page displays:                  │
│ • Order summary                          │
│ • Total amount                           │
│ • Customer info form                     │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ User confirms order                      │
│ Order posted to /orders API              │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Order stored in MongoDB orders           │
│ collection with timestamp                │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Success message shown                    │
│ Cart cleared from state & localStorage   │
└─────────────────────────────────────────┘
```

### 5. **Admin Access Flow**
```
┌─────────────────────────────────────────┐
│ Admin user logged in                     │
│ Admin role set in MongoDB                │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Admin navigates to /admin/dashboard      │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ AdminRoute component checks:             │
│ 1. Is user logged in?                    │
│ 2. Is user an admin? (useAdmin hook)     │
└──────────────┬──────────────────────────┘
               ↓  (Both YES)
┌─────────────────────────────────────────┐
│ Dashboard renders 4 tabs:                │
│ 1. Overview (Analytics)                  │
│ 2. Manage Menu                           │
│ 3. Manage Users                          │
│ 4. Manage Orders                         │
└──────────────┬──────────────────────────┘
               ↓
┌─────────────────────────────────────────┐
│ Admin can:                               │
│ • View/Edit/Delete menu items            │
│ • View users & assign admin roles        │
│ • Track customer orders                  │
│ • View sales analytics                   │
└─────────────────────────────────────────┘
```

---

## 🛠️ Local Development Setup

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local or MongoDB Atlas account)
- **Git**

### Frontend Setup

#### Step 1: Clone Repository
```bash
git clone https://github.com/rakib-hasan/The_Pizza_Garden.git
cd The_Pizza_Garden
```

#### Step 2: Install Dependencies
```bash
npm install
```

#### Step 3: Firebase Configuration
Create `src/firebase/firebase.config.js`:
```javascript
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const app = initializeApp(firebaseConfig);
```

#### Step 4: Environment Configuration
Create `.env` file in root:
```ini
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=your_firebase_key
```

#### Step 5: Start Development Server
```bash
npm run dev
```
Application runs at `http://localhost:5173`

### Backend Setup

#### Step 1: Navigate to Backend
```bash
cd The-Pizza-Garden-Backend
```

#### Step 2: Install Dependencies
```bash
npm install
```

#### Step 3: Environment Variables
Create `.env` file:
```ini
PORT=5000
DB_USER=your_mongodb_user
DB_PASSWORD=your_mongodb_password
NODE_ENV=development
```

#### Step 4: Start Backend Server
```bash
npm run dev
```
Server runs at `http://localhost:5000`

### MongoDB Setup

#### Option 1: Local MongoDB
```bash
# Install MongoDB (macOS with Homebrew)
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify connection
mongosh
```

#### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Add to `.env` as `DB_URI`

### Database Initialization

Collections are created automatically with first data insertion. Seed data:

```bash
# Run seed script (if available)
node seed.js
```

### Running the Full Application

**Terminal 1: Backend**
```bash
cd The-Pizza-Garden-Backend
npm run dev
```

**Terminal 2: Frontend**
```bash
npm run dev
```

**Terminal 3 (Optional): MongoDB**
```bash
mongosh
```

---

## 📊 Project Positioning

### Market Position

**The Pizza Garden** is positioned as a **comprehensive pizza ordering and management platform** that bridges the gap between customer convenience and restaurant operational efficiency.

### Competitive Advantages

| Feature | Competitor A | Competitor B | Pizza Garden |
|---------|--------------|--------------|-------------|
| Real-time Order Tracking | ❌ | ✅ | ✅ |
| Admin Analytics | Basic | ✅ | ✅ (Detailed) |
| Multi-Role Support | ❌ | ✅ | ✅ |
| Cart Persistence | ✅ | ✅ | ✅ |
| Real-time Inventory | ❌ | Basic | ✅ |
| Mobile Responsive | ✅ | ✅ | ✅ |
| Secure Admin Access | Basic | ✅ | ✅✅ (Multi-layer) |

### Target Audience

1. **Pizza Restaurant Owners**
   - Need efficient order management
   - Want real-time analytics
   - Require inventory control

2. **Customers**
   - Want easy online ordering
   - Appreciate menu variety
   - Value order tracking

3. **Restaurant Staff**
   - Simplified order processing
   - User management capabilities
   - Dashboard for quick decisions

### Business Value Proposition

✅ **For Restaurants:**
- Streamlined order processing reduces manual errors
- Real-time inventory prevents stockouts
- Analytics-driven business decisions
- Multi-user roles reduce operational burden

✅ **For Customers:**
- 24/7 ordering accessibility
- Easy menu browsing and customization
- Transparent order status
- Complete order history

### Technology Stack Justification

| Component | Choice | Reason |
|-----------|--------|--------|
| **Frontend** | React 19 | Component-based, performance-optimized |
| **Build Tool** | Vite | Fast HMR, optimized bundling |
| **Styling** | Tailwind + DaisyUI | Rapid development, consistent design |
| **Auth** | Firebase | Secure, scalable, third-party integration |
| **Database** | MongoDB | Flexible schema, scalable, JSON-compatible |
| **API** | Express.js | Lightweight, flexible, Node.js ecosystem |
| **State Mgmt** | React Context + React Query | Minimal bundle size, powerful caching |

### Future Roadmap

- 📲 Mobile app (React Native)
- 💬 Real-time chat support
- 🎫 Loyalty program system
- 📈 Advanced analytics with graphs
- 🤖 AI-powered recommendations
- 📱 SMS/Email notifications
- 🗺️ Google Maps integration
- 💳 Multiple payment gateway support

---

## 📞 Support & Documentation

- **Security Guide:** See [SECURITY_DOCUMENTATION.md](SECURITY_DOCUMENTATION.md)
- **Admin Guide:** See [ADMIN_DASHBOARD_GUIDE.md](ADMIN_DASHBOARD_GUIDE.md)
- **Setup Guide:** See [ADMIN_SETUP_GUIDE.md](ADMIN_SETUP_GUIDE.md)

---

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 👥 Contributors

**Project Team:** The Pizza Garden Development Team

---

**Last Updated:** April 2026  
**Version:** 1.0.0  
**Status:** ✅ Production Ready
