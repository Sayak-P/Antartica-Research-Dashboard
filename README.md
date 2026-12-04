# ❄️ Antarctic Digital Twin

![Antarctic Digital Twin](https://capsule-render.vercel.app/api?type=waving&color=0:061A2B,50:075985,100:38BDF8&height=220&section=header&text=ANTARCTIC%20DIGITAL%20TWIN&fontSize=38&fontColor=FFFFFF&animation=fadeIn&fontAlignY=38&desc=Monitoring%20India's%20Polar%20Research%20Stations&descSize=16&descAlignY=58)

<div align="center">

### 🌍 Bringing India's Antarctic Research Stations to a Digital Environment

A full-stack digital twin monitoring platform for **Maitri** and **Bharati** — India's research stations in Antarctica.

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-Visit_Project-0EA5E9?style=for-the-badge)](https://antarctic-digital-twin-ax8d.onrender.com)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/Sayak-P/Antartica-Research-Dashboard)

<br/>

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Django](https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)

</div>

---

## 📌 Overview

**Antarctic Digital Twin** is a full-stack monitoring platform designed to provide a digital representation of India's Antarctic research stations — **Maitri and Bharati**.

The platform combines a modern React frontend with a Django REST Framework backend to provide:

- 📡 Telemetry data visualization
- 🛰️ Research station status monitoring
- 🤖 AI-assisted insights using Google's GenAI SDK
- 🌐 Centralized digital monitoring interface
- 🔗 REST API-based frontend and backend communication

The goal is to make Antarctic station information easier to visualize, monitor, and understand through a unified digital environment.

---

## ✨ Key Features

| Feature | Description |
|:---|:---|
| 📡 Telemetry Visualization | Visual representation of station telemetry data |
| 🛰️ Station Monitoring | Monitoring interface for Maitri and Bharati |
| 🤖 AI-Assisted Insights | AI-assisted functionality using Google GenAI SDK |
| 🖥️ Digital Twin Dashboard | Centralized interface for station monitoring |
| 🔐 Authentication | JWT-based authentication using SimpleJWT |
| 🔗 REST API Integration | Communication between React and Django |

---

## 🏔️ Research Stations

<div align="center">

| 🇮🇳 Maitri | 🇮🇳 Bharati |
|:---:|:---:|
| India's Antarctic research station | India's Antarctic research station |

</div>

---

## 🛠️ Technology Stack

### 🌐 Frontend

| Technology | Purpose |
|:---|:---|
| React 19 | User interface |
| TypeScript | Type safety |
| Vite | Development server and bundler |
| Tailwind CSS v4 | Styling |
| React Router DOM | Navigation |
| Motion | Animations |
| Lucide React | Icons |
| Google GenAI SDK | AI-assisted functionality |

### ⚙️ Backend

| Technology | Purpose |
|:---|:---|
| Python 3 | Backend programming |
| Django 5 | Backend framework |
| Django REST Framework | REST API development |
| SimpleJWT | Authentication |
| Django CORS Headers | Cross-origin resource sharing |
| SQLite | Database |

---

## 🏗️ Project Architecture

```text
Antartica-Research-Dashboard/
│
├── backend/
│   ├── config/                 # Django settings and URLs
│   ├── stations/               # Station models, views and APIs
│   ├── db.sqlite3              # SQLite database
│   ├── manage.py
│   └── requirements.txt
│
├── public/                     # Static assets and images
│
├── src/
│   ├── api/                    # API client
│   ├── components/             # UI components and dashboards
│   ├── data/                   # Mock and fallback data
│   ├── App.tsx
│   └── index.css
│
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### 📋 Prerequisites

Make sure you have installed:

- Node.js (v18 or later recommended)
- Python (3.10 or later)
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Sayak-P/Antartica-Research-Dashboard.git

cd Antartica-Research-Dashboard
```

### 2️⃣ Backend Setup (Django)

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend server:

```text
http://127.0.0.1:8000/
```

### 3️⃣ Frontend Setup (React + Vite)

Open a new terminal in the project root.

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the root directory based on `.env.example`.

Add your Gemini API key if required:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> ⚠️ Never commit actual API keys or secrets to GitHub.

Start the frontend development server:

```bash
npm run dev
```

Frontend server:

```text
http://localhost:3000/
```

---

## 📜 Available Scripts

Run these commands from the project root.

| Command | Description |
|:---|:---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript type-checking |

---

## 🌐 Live Deployment

<div align="center">

### 🚀 Explore Antarctic Digital Twin

[![Open Live Application](https://img.shields.io/badge/OPEN_LIVE_APPLICATION-0EA5E9?style=for-the-badge&logo=render&logoColor=white)](https://antarctic-digital-twin-ax8d.onrender.com)

**Live Application:**

https://antarctic-digital-twin-ax8d.onrender.com

</div>

---

## 🎯 Project Objective

The objective of Antarctic Digital Twin is to bring India's Antarctic research stations into a unified digital monitoring environment.

By combining modern web technologies, backend APIs, telemetry visualization, and AI-assisted insights, this project explores how digital platforms can improve the accessibility and understanding of information from remote research stations.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Commit and push your changes.
5. Open a Pull Request.

---

<div align="center">

### ❄️ Built for Exploring the Frontiers of Antarctica 🇮🇳

**Antarctic Digital Twin — Maitri | Bharati**

If you find this project interesting, consider giving this repository a ⭐

![Footer](https://capsule-render.vercel.app/api?type=waving&color=0:38BDF8,50:075985,100:061A2B&height=110&section=footer)

</div>
