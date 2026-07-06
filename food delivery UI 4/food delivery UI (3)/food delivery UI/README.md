# Food Delivery UI (React + Vite)

A simple modern food delivery web application built with React.js and Vite.

## Features

1. **Authentication UI** (login/register with basic validation, dummy backend using localStorage)
2. **Protected cart** (redirects to login and keeps return state)
3. **Home page** with hero banner, searchable & filterable restaurant list
4. **Restaurant card** with image, rating, cuisine, and View Menu button
5. **Restaurant menu** page with food search, descriptions, and add‑to‑cart
6. **Cart page** with item quantity controls, remove, subtotal & total
7. **Order placement** navigates to success page with summary and emoji
8. **Persisted state**: cart, auth and theme kept in localStorage
9. **Dark/light mode** with toggle in navbar, smooth transitions
10. **Responsive grid layout**, hover effects, sticky navbar, badges
11. **Loading spinners** during fetches, empty cart message with CTA

## Running the App

1. Clone or download the repository into `c:\Users\KIIT0001\food delivery UI`.
2. Open a terminal in that folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5174` in your browser.

> ⚠️ Data is served from `public/restaurants.json`; no real backend included.
> All authentication is UI‑only and lives in `localStorage`.

## Notes for Developers

- Context providers defined in `src/context`: `CartContext`, `AuthContext`, `ThemeContext`.
- Components are under `src/components`; pages are under `src/pages`.
- CSS lives in `src/App.css` with light/dark theme variables.
- Routes configured in `src/App.jsx` using `react-router-dom` v6.
- To reset state, clear browser localStorage (cart/auth/theme).

Data is fetched from a local JSON file (`public/restaurants.json`) using the Fetch API.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5174 in your browser.

## Architecture

- React functional components
- React Router DOM for navigation
- Context API for cart state
- CSS for styling with a light/dark theme toggle

This project is mainly UI-only and does not connect to a real backend. It is suitable for demonstration or as a starting point for a real food delivery platform.
