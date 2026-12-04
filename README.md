# ❄️ Antarctic Digital Twin

\<div align="center">

\<img src="[https://capsule-render.vercel.app/api?type=waving&color=0:061A2B,50:075985,100:38BDF8&height=220&section=header&text=ANTARCTIC%20DIGITAL%20TWIN&fontSize=38&fontColor=FFFFFF&animation=fadeIn&fontAlignY=38&desc=Monitoring%20India](https://capsule-render.vercel.app/api?type=waving\&color=0:061A2B,50:075985,100:38BDF8\&height=220\&section=header\&text=ANTARCTIC%20DIGITAL%20TWIN\&fontSize=38\&fontColor=FFFFFF\&animation=fadeIn\&fontAlignY=38\&desc=Monitoring%20India)'s%20Polar%20Research%20Stations&descSize=15&descAlignY=58" width="100%" alt="Antarctic Digital Twin"/>

### 🌍 Bringing India's Antarctic Research Stations to a Digital Environment

A full-stack digital twin monitoring platform for **Maitri** and **Bharati** — India's research stations in Antarctica.

\<br/>

\<a href="[https://antarctic-digital-twin-ax8d.onrender.com](https://antarctic-digital-twin-ax8d.onrender.com)"> \<img src="[https://img.shields.io/badge/🚀\_LIVE_DEMO-Visit_Project-0EA5E9?style=for-the-badge](https://img.shields.io/badge/🚀_LIVE_DEMO-Visit_Project-0EA5E9?style=for-the-badge)" alt="Live Demo"/> \</a> \<a href="[https://github.com/Sayak-P/Antartica-Research-Dashboard](https://github.com/Sayak-P/Antartica-Research-Dashboard)"> \<img src="[https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge\&logo=github)" alt="GitHub"/> \</a>

\<br/>\<br/>

\<img src="[https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=flat-square\&logo=react\&logoColor=black)"/> \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square\&logo=typescript\&logoColor=white)"/> \<img src="[https://img.shields.io/badge/Django-092E20?style=flat-square&logo=django&logoColor=white](https://img.shields.io/badge/Django-092E20?style=flat-square\&logo=django\&logoColor=white)"/> \<img src="[https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white](https://img.shields.io/badge/Python-3776AB?style=flat-square\&logo=python\&logoColor=white)"/> \<img src="[https://img.shields.io/badge/PostgreSQL-316192?style=flat-square&logo=postgresql&logoColor=white](https://img.shields.io/badge/PostgreSQL-316192?style=flat-square\&logo=postgresql\&logoColor=white)"/>

\</div>

---

## 🧊 Overview

The **Antarctic Digital Twin** is a full-stack monitoring platform designed to provide a digital representation of India's Antarctic research stations — **Maitri and Bharati**.

It combines a modern React frontend with a Django REST Framework backend to provide telemetry visualization, station status monitoring, and AI-assisted insights.

The platform aims to make Antarctic station information easier to visualize, monitor, and understand through a centralized digital interface.

## ✨ Key Capabilities

| Capability                 | Description                                            |
| :------------------------- | :----------------------------------------------------- |
| 📡 Telemetry Visualization | Visualize station telemetry data                       |
| 🛰️ Station Monitoring     | Monitor the status of Maitri and Bharati               |
| 🤖 AI-Assisted Insights    | Generate insights using Google's GenAI SDK             |
| 🖥️ Digital Twin Dashboard | Centralized interface for Antarctic station monitoring |
| 🔗 REST API Integration    | Connect the React frontend with the Django backend     |

---

## 🏔️ Research Stations

\<div align="center">

\<table>
\<tr>
\<td align="center" width="50%">

### 🇮🇳 Maitri

\<img src="[https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=600](https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=600)" width="100%" alt="Antarctic landscape"/>

India's Antarctic research station.

\</td>
\<td align="center" width="50%">

### 🇮🇳 Bharati

\<img src="[https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600](https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600)" width="100%" alt="Polar ocean landscape"/>

India's Antarctic research station.

\</td>
\</tr>
\</table>

\</div>

---

## 🛠️ Technology Stack

### Frontend

| Technology       | Purpose                        |
| :--------------- | :----------------------------- |
| React 19         | User interface                 |
| TypeScript       | Type safety                    |
| Vite             | Development server and bundler |
| Tailwind CSS v4  | Styling                        |
| React Router DOM | Navigation                     |
| Motion           | Animations                     |
| Lucide React     | Icons                          |
| Google GenAI SDK | AI-assisted functionality      |

### Backend

| Technology            | Purpose                       |
| :-------------------- | :---------------------------- |
| Python 3              | Backend programming           |
| Django 5              | Backend framework             |
| Django REST Framework | REST API development          |
| SimpleJWT             | Authentication                |
| Django CORS Headers   | Cross-origin resource sharing |
| SQLite                | Database                      |

---

## 📂 Project Architecture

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

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js (v18 or later recommended)
- Python (3.10 or later)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Sayak-P/Antartica-Research-Dashboard.git

cd Antartica-Research-Dashboard
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install Python dependencies:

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

Backend will be available at:

`http://127.0.0.1:8000/`

### 3. Set Up the Frontend

Open a new terminal in the project root.

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the root directory based on `.env.example`.

Add your Gemini API configuration if required:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

**Important:** Keep API keys private. Never commit files containing actual secrets to GitHub.

Start the frontend:

```bash
npm run dev
```

Frontend will be available at:

`http://localhost:3000/`

---

## 📜 Available Scripts

Run these commands from the project root.

| Command           | Description                       |
| :---------------- | :-------------------------------- |
| `npm run dev`     | Start the Vite development server |
| `npm run build`   | Build the production frontend     |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run TypeScript type-checking      |

---

## 🌐 Deployment

\<div align="center">

### 🚀 Explore the Live Application

\<a href="[https://antarctic-digital-twin-ax8d.onrender.com](https://antarctic-digital-twin-ax8d.onrender.com)">
\<img src="[https://img.shields.io/badge/OPEN_LIVE_APPLICATION-0EA5E9?style=for-the-badge&logo=render&logoColor=white](https://img.shields.io/badge/OPEN_LIVE_APPLICATION-0EA5E9?style=for-the-badge\&logo=render\&logoColor=white)" alt="Open Live Application"/>
\</a>

**Live Demo:**
[https://antarctic-digital-twin-ax8d.onrender.com](https://antarctic-digital-twin-ax8d.onrender.com)

\</div>

---

## 🎯 Project Objective

The objective of Antarctic Digital Twin is to bring India's Antarctic research stations into a unified digital monitoring environment.

By combining modern frontend technologies, backend APIs, telemetry visualization, and AI-assisted insights, the project explores how digital platforms can improve the accessibility and understanding of remote research station information.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit and push your changes.
5. Open a Pull Request.

---

\<div align="center">

### ❄️ Built for Exploring the Frontiers of Antarctica 🇮🇳

**Antarctic Digital Twin — Maitri | Bharati**

If you find this project interesting, consider giving the repository a ⭐

\<br/>

\<img src="[https://capsule-render.vercel.app/api?type=waving&color=0:38BDF8,50:075985,100:061A2B&height=110&section=footer](https://capsule-render.vercel.app/api?type=waving\&color=0:38BDF8,50:075985,100:061A2B\&height=110\&section=footer)" width="100%" alt="Footer"/>

\</div>
