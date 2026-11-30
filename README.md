# Embroide X Cushion 🧵✨

> Handcrafted soft furnishings boutique inspired by the joyful dopamine decor aesthetic of [kachchaaam.com](http://kachchaaam.com/). Featuring small-batch pure cotton sofa covers, handcrafted bedsheets, pompom cushion covers, dining table covers, and quilted fridge organizers with WhatsApp ordering and Razorpay payment gateway integration.

---

## 🌟 Highlights & Features

- **Exact Sofa & Bedsheet Configurator (kachchaaam.com Style)**:
  - **Sofa Covers**: Configure by Seater (`1 Seater` to `3+2+1+1 Seater`), Style (`Only Seat`, `Seat and Back Combined`, `Seat and Back Separate`), and Handrests (`Not Required`, `Required`) with real-time price calculation (e.g. ₹3,199 for 4-Seater).
  - **Handcrafted Bedsheets**: Select dimensions (`Single`, `Queen`, `King`, `Super King`), fit style (`Flat Sheet`, `Fitted Elastic 8"`, `Fitted Elastic 12"`), and matching pillow covers.
- **WhatsApp Order Integration**:
  - 1-click direct ordering with auto-formatted messages specifying chosen seater/size, style, handrest, and delivery notes.
  - Cart-level multi-item checkout summary on WhatsApp.
  - Floating WhatsApp chat launcher widget with instant FAQ answers.
- **Razorpay Payment Gateway**:
  - Integrated 256-bit SSL encrypted online payment flow (UPI - Google Pay, PhonePe, Paytm, Cards, NetBanking).
  - Interactive simulator and live key support with celebratory confetti (`canvas-confetti`) and printable receipt.
- **Hero Motion & Animations**:
  - Interactive 5-category hero carousel with fluid Framer Motion transitions.
  - 360° rotating artisan craft seal, waving needle stitch lines, and floating dopamine tags.
- **2-Tier Clean Header Architecture**:
  - Single-line announcement ticker with promo coupon (`FIRST10`).
  - Sleek brand navbar and dedicated category navigation bar with zero text wrapping.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS + Custom Handcrafted Design System
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Payments**: Razorpay Checkout SDK (`checkout.razorpay.com/v1/checkout.js`)
- **Effects**: Canvas Confetti

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## ⚙️ Configuration

- **WhatsApp Support Number**: Update `WHATSAPP_PHONE_NUMBER` in `src/utils/whatsapp.ts`.
- **Razorpay API Key**: Replace `DEFAULT_RAZORPAY_KEY` in `src/utils/razorpay.ts` with your Razorpay live/test key.
- **Product Catalog**: Add or modify items in `src/data/products.ts`.
