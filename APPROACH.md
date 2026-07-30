# Architectural Approach & Technical Decisions

This document outlines the software engineering decisions, structural patterns, and architectural trade-offs made during the development of the **Shoe Cart** application.

---

## 1. Architectural Philosophy
The codebase is structured under a **Clean Architecture / Layered Pattern** to isolate concerns, facilitate testability, and decouple the user interface from underlying state and persistence engines.

```
┌─────────────────────────────────────────────────────────┐
│                    Presentation Layer                   │
│        (React Native Views / Shared Custom UI)          │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼ (Actions / Selectors)
┌─────────────────────────────────────────────────────────┐
│                 Application Logic Layer                 │
│      (Custom React Hooks: useCartTotals, useTheme)      │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼ (Dispatches / Slices)
┌─────────────────────────────────────────────────────────┐
│                    Core Domain Layer                    │
│           (Redux Toolkit / State Managers)              │
└────────────────────────────┬────────────────────────────┘
                             │
                             ▼ (Middleware Synchronization)
┌─────────────────────────────────────────────────────────┐
│                    Persistence Layer                    │
│            (Redux Persist / AsyncStorage)               │
└─────────────────────────────────────────────────────────┘
```

### Key Engineering Decisions:
*   **Decoupled Business Logic**: Screen components are strictly presentational. Heavy computations (such as cart totals, itemized counts, stock checks, and tax calculations) are abstracted into custom hooks (e.g., `useCartTotals`), facilitating reuse and standalone unit testing.
*   **Polymorphic Components**: Core visual elements (like `ShoeCard` and standard action buttons) are designed as role-agnostic, configurable components (`variant="grid"` vs `variant="list"`). This eliminates layout duplicate code between Admin and User interfaces.
*   **State-Driven Synchronization**: The Admin inventory and the Customer catalog share a single source of truth in Redux. Any CRUD operations (adding, updating, or deleting shoes) made by the Admin immediately dispatch and update the global store, triggering re-renders in the Customer view dynamically.

---

## 2. State & Data Layer Decisions

### Redux Toolkit (RTK) vs. Prop-Drilling / Context API
For an e-commerce application with concurrent flows (Inventory Management, Cart manipulation, Checkout, and Order history tracking), local component state (`useState`) introduces synchronization bugs, while the Context API causes unnecessary re-renders. 
**Redux Toolkit** was chosen to:
*   Enforce unidirectional data flows.
*   Optimize render cycles through fine-grained selectors (`useAppSelector`).
*   Enable transactional updates (e.g., checking out atomically updates the order list and decrements the inventory stock).

### Persistence & Offline Capabilities
To ensure a robust user experience, the Redux store is hydrated via `redux-persist` using `@react-native-async-storage/async-storage` as the persistence engine. 
*   **Offline-First**: User carts, order histories, and updated shoe inventories are saved to disk instantly. 
*   **Hydration Control**: React Navigation waits for the Redux store hydration to complete before mounting UI layers to prevent transient layout flashes.

---

## 3. Design System & Theme Engine
To ensure visual consistency and smooth responsive rendering across notched and notchless screens:
*   **Dynamic Safe Area Insets**: Replaced brittle, hardcoded status bar heights with the `useSafeAreaInsets` hook. This guarantees that headers align and adapt to device-specific notches (iPhone Dynamic Island, Android notch configurations).
*   **Design Tokens**: Standardized colors (slate backgrounds, emerald success indicators, rich indigo branding accents) and typography scales are centralized. Styles are kept highly responsive using native Flexbox layouts.

---

## 4. Key Trade-offs & Assumptions
1.  **Mock API Layer**: In a production environment, the app would communicate with an external RESTful or GraphQL API. For the scope of this project, database persistence is fully simulated on the client using Redux.
2.  **Authentication and Roles**: Role division is managed locally. In a real-world project, this would be validated by JWT signatures and OAuth servers.
3.  **Image Uri Strategy**: Admin-added images use native device file path strings from `expo-image-picker`. In production, these local assets would be uploaded to a cloud storage bucket (like AWS S3) first, saving only the public URL to the database.
