# DNCC Smart Cart Management System

A modern, responsive frontend demo for **Dhaka North City Corporation (DNCC)** to digitalize street cart registration, tracking, and daily fee collection.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173)

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Intro with platform overview and navigation |
| User Panel | click "Cart Holder Panel" | Cart info + payment simulation |
| Admin Panel | click "Admin Dashboard" | Stats, map, cart table |

## ✨ Features

### User Panel
- View cart info (name, owner, category, license)
- Check today's payment status (Paid / Not Paid)
- Pay via bKash, Nagad, Visa, Mastercard (simulated)
- Reset day button to simulate 24-hour cycle
- Switch between carts

### Admin Panel
- Stats: Total, Paid, Unpaid, Revenue
- Leaflet map with colored markers by category + paid/unpaid indicator
- Searchable, filterable cart table
- Remove cart with smooth animation
- Add new cart via modal form
- Reset all to "Unpaid"

## 🛠 Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (custom design system)
- **Leaflet.js** (interactive map)
- **Lucide React** (icons)
- **Google Fonts**: Sora + DM Sans

## 📦 Build

```bash
npm run build
npm run preview
```

---

*Demo build — no backend, all data is static/mock.*
