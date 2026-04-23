# IronHand Auto – Mechanic Website

A full React + Tailwind CSS website for a mechanic / auto repair business.

## Pages
- **Home** (`/`) — Hero, services preview, why us, gallery, testimonials, CTA
- **Services** (`/services`) — Detailed breakdown of all 6 services with images, prices, and what's included
- **Contact** (`/contact`) — Booking form with validation + success state, contact info, map, FAQ accordion

## Tech Stack
- **React 18** + **React Router v6**
- **Vite** (blazing fast dev server)
- **Tailwind CSS v3**
- **Lucide React** (icons)

---

## 🚀 Setup Instructions (VSCode)

### Prerequisites
Make sure you have **Node.js** installed (v18 or later recommended).
Check with: `node -v`
Download from: https://nodejs.org

### Steps

1. **Copy this folder** to wherever you keep your projects

2. **Open in VSCode**
   ```
   code ironhand-auto
   ```
   Or drag the folder into VSCode.

3. **Open the terminal** in VSCode (`Ctrl + `` ` `` ` or View → Terminal)

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start the dev server**
   ```bash
   npm run dev
   ```

6. **Open in browser** — Vite will show you a local URL, usually:
   ```
   http://localhost:5173
   ```

That's it! The site will hot-reload as you edit files.

---

## Build for Production
```bash
npm run build
```
Output goes to the `/dist` folder — ready to deploy anywhere (Netlify, Vercel, etc.).

## Customisation Tips
- **Business name / info**: Edit `src/components/Navbar.jsx`, `Footer.jsx`, and `src/pages/Contact.jsx`
- **Colors**: Edit `tailwind.config.js` — change the `red`, `dark`, `yellow` values
- **Services**: Edit the `services` array in `src/pages/Services.jsx` and `src/pages/Home.jsx`
- **Images**: Replace Unsplash URLs with your own photos
- **Fonts**: Change the Google Fonts link in `index.html` and update `tailwind.config.js`
