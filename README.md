# 🌟 Ritvanta Nakshatra — Web App

A premium Vedic Astrology & Numerology report generator built with React + Vite.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Add your Anthropic API key
# Open src/pages/ReadingPage.jsx and find the fetch() call.
# Add these headers:
#   'x-api-key': 'YOUR_ANTHROPIC_API_KEY',
#   'anthropic-version': '2023-06-01',

# 3. Run the dev server
npm run dev

# 4. Open http://localhost:5173
```

---

## 📁 Project Structure

```
ritvanta-web/
├── index.html                    # Entry HTML with font imports
├── vite.config.js                # Vite config
├── package.json
│
└── src/
    ├── main.jsx                  # App entry point
    ├── App.jsx                   # Router setup
    │
    ├── components/
    │   ├── StarField.jsx         # Animated star background
    │   └── Navbar.jsx            # Navigation bar
    │
    ├── pages/
    │   ├── LandingPage.jsx       # Home page (/)
    │   ├── AboutPage.jsx         # About page (/about)
    │   ├── ReadingPage.jsx       # Form page (/reading)
    │   └── ReportPage.jsx        # Report page (/report)
    │
    └── styles/
        ├── global.css            # Variables, reset, shared components
        ├── landing.css           # Landing page styles
        ├── about.css             # About page styles
        ├── reading.css           # Reading form styles
        └── report.css            # Report page styles
```

---

## 🔑 API Key Setup

**For local development**, add your key directly in `ReadingPage.jsx`:

```js
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'sk-ant-YOUR_KEY_HERE',
  'anthropic-version': '2023-06-01',
},
```

**For production**, set up a backend proxy so your key is never exposed:

### Option A: Vercel Edge Function

Create `api/reading.js`:

```js
export default async function handler(req, res) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.json(data);
}
```

Then in `ReadingPage.jsx`, change the URL to `/api/reading`.

### Option B: Netlify Function

Same logic, deployed as `netlify/functions/reading.js`.

---

## 🎨 Customisation

### Your Details (About Page)

Open `src/pages/AboutPage.jsx` and replace:

- `Your Name Here` — your actual name
- `[your city]` — your city
- `[your guru / institution]` — your training background
- Photo placeholder — add `<img src="/your-photo.jpg" alt="Name" />`
- Testimonials array — your real client quotes
- `mediaFeatures` array — your actual press mentions

### Brand Colors

All colors are CSS variables in `src/styles/global.css`:

```css
--gold: #c9a96e;
--gold-bright: #d4af37;
--bg-0: #050510;
```

### AI Prompt

Edit `SYSTEM_PROMPT` in `src/pages/ReadingPage.jsx` to customise the report structure, tone, and sections.

---

## 🏗️ Build for Production

```bash
npm run build
# Output goes to /dist — deploy to Vercel, Netlify, or any static host
```

### Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag /dist folder to netlify.com/drop
```

---

## 📱 Pages

| Route      | Page                                                |
| ---------- | --------------------------------------------------- |
| `/`        | Landing page with hero, features, how-it-works      |
| `/about`   | About Me page with story, methodology, testimonials |
| `/reading` | Form page (Name, DOB, Email, Phone)                 |
| `/report`  | Generated report with sticky TOC, share buttons     |

---

## 🛠️ Tech Stack

| Library          | Purpose                                   |
| ---------------- | ----------------------------------------- |
| React 18         | UI framework                              |
| Vite             | Build tool                                |
| react-router-dom | Client-side routing                       |
| react-markdown   | Render AI report markdown                 |
| remark-gfm       | GitHub-flavored markdown support          |
| Google Fonts     | Cinzel + EB Garamond + Cormorant Garamond |

---

_May the stars guide your code. ✦ ॐ ✦_
