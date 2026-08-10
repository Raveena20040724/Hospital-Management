# SwiftRoute Logistics - Web Application

> **Reliable Logistics Solutions, Delivered on Time**

SwiftRoute Logistics is a modern, high-performance, fully responsive Logistics and Supply Chain web application engineered with **React 18, TypeScript, Vite, Tailwind CSS, Framer Motion**, and interactive shipping widgets.

---

## 🚀 Key Features & Capabilities

- **Interactive Shipment Tracking**: Live waybill status, pickup/current/destination locations, real-time progress timeline, driver details, and preloaded demo tracking IDs (`SR-884920`, `SR-993012`, `SR-104928`, `SR-552910`).
- **Delivery Price & Shipping Calculator**: Dynamic rate estimator accounting for weight, dimensions, distance, delivery velocity (Standard, Express, Same-Day), and freight mode with itemized tax and fuel surcharge breakdowns.
- **Interactive Network Map**: Leaflet OpenStreetMap powered distribution hub inspector showing total storage capacity, available space, and contact info across 25+ nationwide hubs.
- **Comprehensive Page Suite**:
  - **Home Page**: Hero section with floating status cards, live tracking box, animated statistics counters (`React CountUp`), 12 services grid, 8-step precision process timeline, client testimonial slider (`Swiper.js`), vehicle fleet preview, industry sector cards, technology ecosystem, and FAQ accordion.
  - **About Page**: 15+ years story, mission/vision cards, executive leadership team, and quality compliance certifications (ISO 9001, GDP, TAPA Class A, HACCP).
  - **Services & Service Details**: Category filter tabs, keyword search, detailed specs, coverage areas, vehicle types, timelines, and prefilled quote request form.
  - **Tracking Page**: Full telemetry tracking dashboard with timeline progress and sample ID triggers.
  - **Fleet Catalog**: Vehicle filter tabs (Mini Trucks, Delivery Vans, Container Trucks, Reefers, Heavy-Duty, Trailers, Tankers) with specifications and vehicle booking modal.
  - **Warehousing**: Storage facilities, WMS live stock lookup demo, climate control, CCTV monitoring, and hub locator.
  - **Industries We Serve**: Tailored strategies for 12 key industry sectors.
  - **Blog & Articles**: Industry insights, author profiles, and full post viewer.
  - **Contact Page**: Branch locations, office details, interactive map, validated contact form, and 24/7 hotline.
  - **NotFound (404) Page**: Custom animated route error page.
- **Form Validation & Notifications**: React Hook Form + Zod schema validation, Toast notifications (`react-toastify`), and simulated EmailJS dispatch integration.
- **Theme & Responsiveness**: Dark/Light mode toggle with persistent state in `localStorage` and mobile-first responsive layout down to mobile viewports.

---

## 🛠️ Technology Stack

- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Navigation**: React Router DOM (v6) with lazy-loaded route chunks
- **Icons & Motion**: Lucide React, Framer Motion
- **Form Handling**: React Hook Form, Zod Resolver
- **Widgets & Utilities**: Leaflet, React Leaflet, Swiper.js, React CountUp, React Toastify, React Helmet Async, EmailJS

---

## 📦 Installation & Local Setup Instructions

1. **Clone or Navigate to the Workspace Directory**:
   ```bash
   cd "c:/Users/acer/Desktop/Multispeciality Hospital"
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---

## 🧪 Sample Shipment Tracking IDs

Test the tracking tool with these preloaded mock waybill numbers:
- `SR-884920` - Express Air & Road Freight (Chicago → New York)
- `SR-993012` - Cold Chain Bio-Pharma (Boston → Atlanta)
- `SR-104928` - Heavy Automotive Components (Detroit → Assembly Plant)
- `SR-552910` - Rail & Road Agricultural Cargo (Sacramento → Seattle)

---

## 📄 License
Commercial License - SwiftRoute Logistics Inc. All rights reserved.
