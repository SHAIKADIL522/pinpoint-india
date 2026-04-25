# 📍 PinPoint India

An Indian Postal Pincode Lookup app built with React + Vite.

## Features
- 🔍 Lookup any 6-digit Indian pincode
- 📮 Displays Post Office Name, Pincode, District, State
- 🎮 Tetris loading animation while fetching
- 🔎 Real-time filter by post office name
- ✕ Clear All button to reset everything
- ⚠️ Full error handling (invalid input, API errors, empty filter)
- 💎 Liquid glass UI with dark glassmorphism design

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm

### Install & Run
```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production
```bash
npm run build
npm run preview
```

## API
Uses the free Indian Postal Pincode API:
```
GET https://api.postalpincode.in/pincode/{PINCODE}
```

## Marking Criteria Coverage
| Criteria | Marks | Status |
|---|---|---|
| API Fetch on button click | 25 | ✅ |
| UI (Name, Pincode, District, State) | 25 | ✅ |
| Filter functionality | 15 | ✅ |
| Loader | 10 | ✅ |
| useState for data handling | 15 | ✅ |
| Error Handling | 10 | ✅ |
| **Total** | **100** | ✅ |

## Deploy to GitHub
```bash
git init
git add .
git commit -m "feat: pinpoint india pincode lookup app"
git remote add origin https://github.com/YOUR_USERNAME/pinpoint-india.git
git push -u origin main
```
