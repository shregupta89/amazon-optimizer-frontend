# Amazon Listing Optimizer - Frontend

React frontend for optimizing Amazon product listings using AI.

## Setup

### 1. Clone Repository
```bash
git clone <your-frontend-repo-url>
cd amazon-optimizer-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` file:
```env
VITE_API_URL=http://localhost:5001/api
```

Change the URL if your backend runs on a different address.

### 4. Start Development Server
```bash
npm run dev
```

App runs on `http://localhost:3000`

---

## Features

✅ Input ASIN and optimize listings  
✅ Side-by-side comparison (original vs optimized)  
✅ View optimization history by ASIN  
✅ Clean, modern UI with Tailwind + shadcn  
✅ Loading states and error handling  

## Pages

- **`/`** - Optimize new product
- **`/history`** - View past optimizations

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- shadcn/ui components
- React Router
- Axios

## Requirements

- Node.js 18+
- Backend API running (see backend repository)

## Build for Production

```bash
npm run build
npm run preview
```

## Environment Variables

| Variable        | Description                    | Default                      |
|-----------------|--------------------------------|------------------------------|
| VITE_API_URL    | Backend API URL                | http://localhost:5001/api    |

## Project Structure

```
src/
├── components/
│   └── ui/              # shadcn/ui components
├── lib/
│   └── utils.js         # Utility functions
├── pages/
│   ├── Optimize.jsx     # Main optimization page
│   └── History.jsx      # History view page
├── services/
│   └── api.js           # API integration
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Backend Repository

This frontend requires the backend API to be running.  
Backend repository: [link-to-backend-repo]

See **SETUP.md** for detailed setup instructions.