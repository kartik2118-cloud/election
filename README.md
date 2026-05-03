# 🗳️ Election Navigator

A modern, responsive web application for navigating the 2024 U.S. Presidential Election — featuring an **Interactive Election Timeline** and an **AI-powered Chat Assistant**.

![Election Navigator](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-38BDF8?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

### 🗓️ Interactive Election Timeline (Left Panel — 60%)
- **5 sequential election phases** with hardcoded dataset:
  1. Voter Registration
  2. Candidate Nominations
  3. Campaigning *(Active Phase)*
  4. Polling Day
  5. Counting & Results
- **Click to expand** each phase with smooth CSS transitions revealing:
  - 📅 Key Dates
  - 📄 Required Documents
  - ℹ️ Phase Description
  - 📊 Stats (voter counts, delegates, etc.)
- **Visual active phase** highlighting with pulse animation and `● CURRENT` badge
- **Progress bar** showing overall election completion (40%)
- Color-coded connector dots per phase

### 🤖 Election Chat Assistant (Right Panel — 40%)
- **Keyword-based mock AI** with instant replies:
  | Keyword | Response |
  |---|---|
  | `register`, `vote` | Registration guide with required documents + deadline |
  | `when`, `date`, `poll` | Polling Day info (Nov 5, 2024) |
  | `bring`, `id`, `document` | What to bring on voting day |
  | *(default)* | General help menu |
- **Auto-scroll** to newest message on every reply
- **Animated typing indicator** (3-dot bounce)
- **Quick Question** buttons for one-tap prompts
- Slide-up animation on new messages
- Reset conversation button

### 🎨 UI/UX
- **Light / Dark mode** toggle (full theme switch)
- **Responsive** — mobile tab switcher (Timeline ↔ AI Chat)
- **Inter** font (Google Fonts)
- Violet/Indigo gradient accent system
- Glassmorphism sticky navbar

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/kartik2118-cloud/election.git
cd election

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗️ Project Structure

```
election-navigator/
├── public/
├── src/
│   ├── components/
│   │   ├── ElectionTimeline.jsx   # Left panel — 5-step interactive timeline
│   │   └── ChatbotAssistant.jsx   # Right panel — keyword-matching chat UI
│   ├── App.jsx                    # Root layout (60/40 split, dark mode)
│   ├── App.css
│   ├── index.css                  # Tailwind CSS entry point
│   └── main.jsx
├── index.html                     # SEO meta + Inter font
├── vite.config.js                 # Vite + @tailwindcss/vite plugin
├── package.json
└── README.md
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 18 | UI framework |
| [Vite](https://vite.dev/) | 8 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Styling (via `@tailwindcss/vite`) |
| [Lucide React](https://lucide.dev/) | latest | Icon library |

---

## 📦 Scripts

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 🗺️ Election Phases Dataset

The timeline uses a hardcoded JSON dataset (`ELECTION_STEPS`) inside `ElectionTimeline.jsx`:

```js
const ELECTION_STEPS = [
  { id: 1, phase: 'Phase 1', title: 'Voter Registration', status: 'completed', ... },
  { id: 2, phase: 'Phase 2', title: 'Candidate Nominations', status: 'completed', ... },
  { id: 3, phase: 'Phase 3', title: 'Campaigning', status: 'active', ... },
  { id: 4, phase: 'Phase 4', title: 'Polling Day', status: 'upcoming', ... },
  { id: 5, phase: 'Phase 5', title: 'Counting & Results', status: 'upcoming', ... },
];
```

Each step contains `keyDates`, `requiredDocuments`, `whatHappens`, and `stats`.

---

## 💬 Chat Assistant Logic

The chatbot uses regex-based keyword matching (no external API):

```js
// register / vote → registration guide
if (/register|vote|voting|eligible/.test(lower)) { ... }

// when / date / polling → polling day info  
if (/when|date|time|poll|schedule/.test(lower)) { ... }

// bring / id / document → what to carry
if (/bring|carry|need|id|document/.test(lower)) { ... }

// default fallback
return { text: 'I am your Election Assistant! ...' }
```

---

## 🎨 Design System

- **Primary accent:** Violet (`#7C3AED`) → Indigo (`#4F46E5`)
- **Success:** Emerald (`#10B981`)
- **Font:** Inter (Google Fonts)
- **Dark mode:** Tailwind `dark:` variant via class strategy
- **Transitions:** CSS `max-height` for expand/collapse, `opacity` fade-ins

---

## 📄 License

MIT © 2024 Kartik

---

> *For informational and demonstration purposes only. Not affiliated with any official election authority.*
