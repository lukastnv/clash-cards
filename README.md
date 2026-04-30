# ⚔️ Clash Cards

Cinematic web card game inspired by **Super Trunfo**, featuring a modular architecture and themed experiences like **Saint Seiya**, **Football**, and **Jujutsu Kaisen**.

---

## 🎮 Overview

Clash Cards is a modern reinterpretation of the classic Super Trunfo concept, focused on:

* 🎨 **Cinematic UI/UX**
* 🧩 **Modular theme system**
* ⚡ **Smooth animations and transitions**
* 🧠 **Strategic attribute-based gameplay**

Each theme has its own visual identity, HUD, and experience while sharing a unified game logic.

---

## 🚀 Tech Stack

* **React**
* **TypeScript**
* **TailwindCSS**
* **Framer Motion**

---

## 🧱 Architecture

The project is built with a modular structure:

```bash
src/
 ├── components/
 │   ├── cards/
 │   ├── game/
 │   ├── common/
 │   └── themes/
 │       ├── saints/
 │       ├── football/
 │       └── jujutsu/
 ├── hooks/
 ├── data/
 └── assets/
```

* Each theme has its own **GameBoard**, **HUD**, and visuals
* Shared logic is handled via custom hooks (`useGameLogic`)
* Components are reusable and theme-driven

---

## 🎨 Features

* ⚔️ Attribute selection system (Super Trunfo style)
* 🤖 CPU decision logic
* 🎯 Dynamic round resolution
* 🔥 Cinematic battle feedback (impact, glow, transitions)
* 🧩 Tie pile system
* 🖼️ Custom themed UI (Saint Seiya, Football, Jujutsu)

---

## 🧩 Current Themes

* 🟡 **Saint Seiya (Saints Edition)** – Golden cinematic UI
* ⚽ **Football Edition** – Stadium-based layout
* 🔥 **Jujutsu Edition** – Anime-inspired visuals

---

## 🛠️ Installation

```bash
# Clone repository
git clone https://github.com/seu-usuario/clash-cards.git

# Enter folder
cd clash-cards

# Install dependencies
npm install

# Run project
npm run dev
```

---

## 📦 Build

```bash
npm run build
```

---

## 🎯 Future Improvements

* ⭐ New themes(Street Racing, Naruto and Kings League Brazil)
* 🌐 Online multiplayer mode

---

## 👨‍💻 Author

**Lucas Machado**

---

## 📄 License

This project is for portfolio and educational purposes.
