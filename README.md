<p align="center">
  <img src="./assets/logo.png" width="140" height="140" alt="SoleStride Logo" style="border-radius: 28px;" />
</p>

<h1 align="center">SoleStride</h1>

<p align="center">A professional, role-based e-commerce React Native application built with <strong>Expo SDK 57</strong>, <strong>TypeScript</strong>, <strong>Redux Toolkit</strong>, and <strong>React Navigation</strong>.</p>

---

## 📱 Features & Highlights

### 🔒 Role-Based Architecture
*   **Dual Personas**: Instantly sign in as either an **Admin** (Inventory Manager) or a **User** (Customer).
*   **Zero Setup Testing**: Integrated role quick-cards allow rapid, credential-free testing during evaluation.

### 🛠️ Admin Dashboard (Inventory & Analytics)
*   **Dynamic Business Metrics**: High-level KPIs display Total Stock, Total Checkouts, and Cumulative Sales Revenue computed dynamically from the user transaction state.
*   **Complete CRUD Capabilities**: Fully-managed form panel to add and edit shoes with validation checks (brand, model, multiple sizes, stock, price).
*   **Native Photo Picker**: Incorporates `expo-image-picker` to select and set product images from the local device media library.

### 🛒 Customer E-Commerce Journey
*   **Discover Catalog**: High-performance grid layout with instant brand filtering and a real-time matching search bar.
*   **Details & Product View**: Dynamic product visualizer with ratings, details, descriptions, and custom size-selector tags.
*   **Shopping Cart**: Increment/decrement cart quantities bounds-checked against remaining stock, remove items, and calculate checkout totals dynamically.
*   **Order History**: Checkouts generate formal invoices displayed in an interactive, responsive orders history panel.

### 💾 Persistence Middleware
*   Redux state updates automatically serialize to local storage using `redux-persist` and `@react-native-async-storage/async-storage`, maintaining shopping carts, orders, and custom products across app closing and device reboots.

---

## 🛠️ Technology Stack
*   **Base Framework**: Expo SDK 57 (React Native 0.81)
*   **State Management**: Redux Toolkit & React Redux
*   **Storage Middleware**: Redux Persist & AsyncStorage
*   **Navigation Engine**: React Navigation (Native Stack, Bottom Tabs)
*   **UI Components**: React Native Paper & Expo Vector Icons (`@expo/vector-icons`)

---

## 📂 Core Directory Structure

```
src/
├── components/          # Shared polymorphic UI components (Button, ShoeCard, EmptyState)
├── hooks/               # Custom controllers abstracting business logic (useCartTotals)
├── navigators/          # Type-safe bottom-tab and native stack configurations
├── redux/               # Redux slices (Auth, Shoes, Cart, Orders) & Store configurator
├── screens/             # Presentation views partitioned by role (Login, Admin, User)
├── theme/               # Core design tokens (Colors, Spacing, Typography)
├── utils/               # Types, data validators, form helpers, and mock inventory
└── __tests__/           # Unit tests asserting core cart & checkout mutations
```

---

## 🚀 Getting Started

### 1. Installation
Ensure you have [Node.js](https://nodejs.org/) installed, then run:
```bash
npm install
```

### 2. Launching the App
Run the local development server:
```bash
npm run start
```
*   **Android**: Scan the terminal QR code via the **Expo Go** app.
*   **iOS**: Scan the terminal QR code using your iOS Camera app.
*   **Web**: Press `w` to run on the web browser.

---

## 🧪 Testing
Unit tests assert store mutations, cart logic, and inventory management:
```bash
npm run test
```
