# Helpify client

React 18 + Vite + Tailwind. Run with `npm install` then `npm run dev` (port 5173). The API must be running on port 5000.

- `src/lib/`: axios instance, auth context, English/Urdu dictionary (`i18n.jsx`), constants that mirror the server
- `src/components/`: layout with notification bell (polls every 20 s), shared UI
- `src/pages/`: landing, auth, public tracking, booking detail, and `customer/`, `provider/`, `admin/`

Palette and fonts are defined in `tailwind.config.js` (burgundy and ivory with a brass accent; moss green only for positive states; Cormorant Garamond and Libre Franklin, Noto Naskh Arabic for Urdu).
