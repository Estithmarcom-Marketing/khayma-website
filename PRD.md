# Product Requirements Document (PRD): Alkhimah (Al Khayma Store)

## 1. Project Overview
**Alkhimah** (Arabic for "The Tent") is a premium e-commerce platform specialized in camping tents, outdoor equipment, and wilderness gear, primarily serving the Saudi Arabian (KSA) market. The platform combines a traditional retail experience with a unique custom-tailoring service for tents, catering to both casual campers and professional outdoor enthusiasts.

### 1.1 Vision
To be the leading destination for high-quality camping and outdoor essentials in the Middle East, providing durable products that withstand the desert environment.

### 1.2 Mission
To provide reliable, high-quality camping equipment and bespoke tent customization services with a focus on durability, fast execution, and customer satisfaction.

---

## 2. Target Audience
*   **Outdoor Enthusiasts:** Individuals looking for high-quality camping gear for weekend trips.
*   **Professional Campers:** People requiring specialized equipment for extended desert stays.
*   **Event Organizers:** Users seeking custom-sized or specifically designed tents for gatherings.
*   **Local Residents:** Users in Saudi Arabia looking for trusted, locally-aware camping solutions.

---

## 3. Core Features

### 3.1 Storefront & Discovery
*   **Dynamic Home Page:** Features curated banners, trending products, categories, and special offers.
*   **Comprehensive Shop:** Multi-faceted filtering (Category, Brand, Price, Rating, Color, Size) and sorting (Latest, Price).
*   **Product Details:** Rich product information, image galleries, specification tables, and related product suggestions.
*   **Stock Management:** "Notify Me" feature for out-of-stock items.

### 3.2 Tent Customization (USP)
*   **Custom Request System:** A dedicated interface for users to submit specific requirements for custom tents.
*   **Multi-Step Submission:** Users can provide dimensions (size), detailed descriptions, and upload reference images.
*   **Direct Inquiry:** Integration with a backend system to process customization requests and provide quotes.

### 3.3 User Experience & Engagement
*   **Bilingual Support:** Full RTL (Arabic) and LTR (English) localization.
*   **OTP-Based Authentication:** Secure and seamless login using Saudi mobile numbers.
*   **Personalized Dashboard:** Management of profile, multiple shipping addresses, and order history.
*   **Wishlist:** Save products for future purchase.
*   **Reviews & Ratings:** Customer feedback loop for products.
*   **Notifications:** Real-time updates on order status and stock availability.

### 3.4 Shopping & Checkout
*   **Synchronized Cart:** Persistent shopping cart across sessions.
*   **Secure Checkout:** Streamlined multi-step checkout process.
*   **Payment Options:** Integration with local and international gateways:
    *   Mada, Visa, Mastercard
    *   Apple Pay
    *   Buy Now Pay Later (BNPL): **Tabby** and **Tamara**
*   **Order Tracking:** Detailed tracking from "Pending" to "Delivered" with options to re-pay failed transactions.

---

## 4. Technical Stack

### 4.1 Frontend
*   **Framework:** Next.js 15+ (App Router) for SEO and performance.
*   **Language:** TypeScript for type-safe development.
*   **Styling:** Tailwind CSS 4 with Shadcn/UI and Radix UI primitives.
*   **State Management:**
    *   **Zustand:** Lightweight client-side state (Cart).
    *   **TanStack Query (v5):** Efficient server-state management and caching.
*   **Forms & Validation:** React Hook Form / Formik with Zod for robust validation.
*   **Animations:** Swiper.js, Embla Carousel, and Tailwind transitions.

### 4.2 Infrastructure & Tools
*   **API Client:** Axios with centralized interceptors for authentication.
*   **Monitoring:** Sentry for error tracking and performance monitoring.
*   **Icons:** Lucide React.
*   **Date Handling:** Date-fns.

---

## 5. Functional Requirements

### 5.1 Authentication
*   User enters phone number.
*   System validates number and sends 6-digit OTP.
*   User enters OTP to establish session (stored in secure cookies).

### 5.2 Product Management
*   Support for product variations (Size, Color).
*   Dynamic pricing based on offers and tax calculations.
*   Slug-based SEO-friendly URLs.

### 5.3 Order Lifecycle
*   **Pending:** Order placed, awaiting payment/confirmation.
*   **Processing:** Order being prepared.
*   **Shipped:** Dispatched for delivery.
*   **Delivered:** Successfully received by customer.
*   **Canceled:** Order voided by user or system.

---

## 6. Non-Functional Requirements
*   **Performance:** Optimized images (next/image) and server-side rendering for critical pages.
*   **Accessibility:** ARIA-compliant components via Radix UI.
*   **Security:** Protected API routes, secure cookie management, and data validation.
*   **Responsiveness:** Mobile-first design for all screens (Drawer menus for mobile navigation).
*   **Internationalization:** Strategic use of `next-intl` logic for locale-aware routing and translations.

---

## 7. Roadmap & Future Enhancements
*   **Loyalty Program:** Points system for frequent buyers.
*   **Live Chat:** Real-time support integration.
*   **Advanced Customization:** Interactive 3D tent visualizer for the customization tool.
*   **PWA Support:** Offline capabilities and push notifications.
*   **Expanded Logistics:** Integration with more local shipping providers (Aramex, SMSA).
