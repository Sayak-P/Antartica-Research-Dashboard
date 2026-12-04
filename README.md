# Antarctic Digital Twin

A full-stack digital twin monitoring platform for India's Antarctic research stations — **Maitri** and **Bharati**.

**Live Demo:** [https://antarctic-digital-twin-ax8d.onrender.com](https://antarctic-digital-twin-ax8d.onrender.com)

---

## Overview

The **Antarctic Digital Twin** provides real-time telemetry visualization, station status monitoring, and AI-assisted insights for India's polar research stations in Antarctica. It combines a modern React + Vite frontend with a Django REST Framework backend.

---

## Tech Stack

### Frontend
- **React 19** & **TypeScript**
- **Vite** (dev server & production bundler)
- **Tailwind CSS v4**
- **React Router DOM**
- **Motion** (animations)
- **Lucide React** (icons)
- **Google GenAI SDK (`@google/genai`)**

### Backend
- **Python 3** & **Django 5**
- **Django REST Framework (DRF)**
- **SimpleJWT** (`djangorestframework-simplejwt`)
- **Django CORS Headers** (`django-cors-headers`)
- **SQLite** (`db.sqlite3`)

---

## Project Structure

```text
remix-antarctic-digital-twin/
├── backend/                  # Django backend
│   ├── config/               # Django project settings & URLs
│   ├── stations/             # Station models, views, services, & APIs
│   ├── db.sqlite3            # SQLite database
│   ├── manage.py
│   └── requirements.txt      # Python dependencies
├── public/                   # Static assets & background images
├── src/                      # React frontend source
│   ├── api/                  # API client
│   ├── components/           # UI components & station dashboards
│   ├── data/                 # Mock/fallback data
│   ├── App.tsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js** (v18+ recommended)
- **Python** (3.10+ recommended)

### 1. Clone the Repository
```bash
git clone https://github.com/Sayak-P/Antartica-Research-Dashboard.git
cd Antartica-Research-Dashboard
```

### 2. Backend Setup (Django)
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
The backend server will start at `http://127.0.0.1:8000/`.

### 3. Frontend Setup (Vite + React)
Open a new terminal in the project root:
```bash
npm install
```

Create a `.env.local` file in the root directory (based on `.env.example`) and add your Gemini API key if required:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the frontend development server:
```bash
npm run dev
```
The frontend will be available at `http://localhost:3000/`.

---

## Available Scripts

In the root directory:
- `npm run dev` — Start the Vite development server on port `3000`
- `npm run build` — Build the production frontend bundle
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type-checking (`tsc --noEmit`)

---

## Deployment

The application is deployed and accessible at:
- **Live URL:** [https://antarctic-digital-twin-ax8d.onrender.com](https://antarctic-digital-twin-ax8d.onrender.com)
