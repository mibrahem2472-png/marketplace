# 🛒 Marketplace App

A modern Marketplace web application built with **React + TypeScript** that allows users to browse, create, and interact with listings similar to platforms like OLX.

---

## 🚀 Features

- 🔐 User Authentication (Register / Login / Logout)
- 📝 Add & Manage Listings
- 📂 Browse by Categories
- 🔎 Search Functionality
- ❤️ Favorites System
- 💬 Built-in Chat (Frontend simulation)
- 🌙 Dark Mode Support
- 📱 Fully Responsive Design

---

## 🧠 Tech Stack

- React
- TypeScript
- React Router
- Context API
- Tailwind CSS
- LocalStorage (for persistence)

---

## 📁 Project Structure
src/
├── assets/ # Images and static files
├── components/
│ ├── layout/ # Navbar, Footer
│ ├── home/ # Home sections (Hero, Categories, etc.)
│ └── ui/ # Reusable UI components
│
├── context/ # Global state (Auth, Products, Theme, Favorites)
├── data/ # Static data (products, categories)
├── pages/
│ ├── static/ # About, Contact, etc.
│ ├── Home.tsx
│ ├── Listings.tsx
│ ├── CategoryPage.tsx
│ ├── ProductDetails.tsx
│ ├── ContactSeller.tsx
│ ├── AddListing.tsx
│ ├── Favorites.tsx
│ ├── Profile.tsx
│ ├── Login.tsx
│ └── Register.tsx
│
├── types/ # TypeScript types
├── App.tsx # Main app + routing
├── main.tsx # App entry point
└── index.css # Global styles


---

## 🔄 App Flow

1. User opens the app → Home page loads
2. User can:
   - Browse categories
   - Search listings
   - View product details
3. To interact:
   - User must register/login
4. After login:
   - Add listings
   - Save favorites
   - Chat with sellers
   - Manage profile

---

## 💬 Chat System

- Built as a **frontend simulation**
- Messages are stored in state
- Auto-reply from seller (demo only)

> Ready to be replaced with real-time backend (Socket.io or Firebase)

---

## ⚠️ Notes

- This project is a **Frontend MVP**
- Uses **LocalStorage** instead of a real database
- Chat is not real-time between users
- Designed to be easily connected to a backend API

---

## 🧪 How to Run

```bash
npm install
npm run dev