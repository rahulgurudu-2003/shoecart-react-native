# Roadmap & Future Architectural Enhancements

If allocated additional development iterations, the following engineering enhancements and product features would be prioritized to scale the **Shoe Cart** application to production-ready capabilities:

---

## 1. Core Technical Optimizations

### ⚡ Database Performance Upgrade (MMKV / SQLite)
*   **MMKV Integration**: Replace `AsyncStorage` with **MMKV** for local key-value storage. MMKV executes read/write operations synchronously on the C++ level via JSI (Javascript Interface), delivering over $10\times$ faster hydration times and eliminating startup render blocks.
*   **SQLite (for Complex Offline Analytics)**: As the scale of orders and inventory grows, migrate state query filters to an embedded SQLite database using `expo-sqlite` to perform indexed queries rather than loading complete JSON models into memory.

### 🖼️ High-Performance List Rendering (FlashList)
*   **Shopify FlashList**: Swap standard React Native `FlatList` components with Shopify's `FlashList`. FlashList recycles cell views instead of destroying and rebuilding them. This maintains a steady 60 FPS scroll rate and prevents cell blanking on lower-end devices.

---

## 2. Advanced Product Features

### 🔐 Enterprise Authentication & Biometrics
*   **OAuth 2.0 / JWT**: Replace local state role-simulation with a true OAuth 2.0 flow using JSON Web Tokens (JWT), managing secure refresh cycles via native keychain/secure store.
*   **Biometrics Integration**: Implement biometrics (FaceID/Android BiometricPrompt) using `expo-local-authentication` to let returning users log in securely without re-entering credentials.

### 💳 Sandbox Payment Gateway
*   **Stripe SDK Integration**: Integrate native Stripe payment sheets to tokenize credit card payloads, handle multi-currency transactions, and support Apple Pay / Google Pay checkouts.

### 🔍 Elastic Search & Dynamic Filtering
*   **Faceted Search**: Develop a unified filtering panel allowing clients to filter products dynamically across multiple dimensions (price range sliders, brands, size lists, color ways, and reviews).
*   **Search Optimization**: Debounce text input handlers using a standard hook to prevent redrawing lists on every keystroke, keeping scrolling smooth.

---

## 3. Operations & Reliability (CI/CD)

### 📈 Testing Strategy
*   **End-to-End (E2E) Automation**: Configure E2E browser and device automation tests using **Detox** to validate major user pathways (e.g., browsing catalogs, adding items, executing checkouts, and verifying stock depletion).
*   **Snapshot Verification**: Incorporate Jest snapshot tests for custom reusable components (`Button`, `ShoeCard`) to protect layouts from accidental design changes during refactoring.

### 🩺 Production Telemetry
*   **Sentry SDK**: Deploy Sentry for instant crash reporting, JavaScript exception tracking, and performance bottleneck tracing across release bundles.
