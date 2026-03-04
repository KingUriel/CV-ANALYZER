# CVScan — AI-Powered CV Analyzer

A full-stack web application that analyzes CVs against job descriptions using AI (Llama 3.1 via Groq). Built with Django (backend) and React (frontend), fully Dockerized.

---

## Features

- **PDF Parsing**: Handles multi-page PDFs, scanned documents, and image-based PDFs using OCR (pytesseract + PyMuPDF)
- **AI Analysis**: Uses `llama-3.1-8b-instant` via Groq API (free tier available)
- **Job Description Input**: Paste text manually OR provide a URL to auto-fetch the job posting
- **Match Scoring**: Overall score (0-100), letter grade, hire recommendation
- **Category Breakdown**: Radar chart + bar chart for Technical Skills, Experience, Education, Soft Skills, Culture Fit
- **Skills Matrix**: Matched skills, missing skills, all extracted skills by category
- **Experience Timeline**: Visual career history with duration chart
- **Improvement Suggestions**: Priority actions, skills to learn, ATS keywords, CV content tips

---

## Prerequisites

- Docker & Docker Compose installed
- A **free** Groq API key → [console.groq.com](https://console.groq.com)

---

## Quick Start

### 1. Clone / download this project

```bash
cd CV-ANALYZER
```

### 2. Set up environment

```bash
cp .env.example .env
# Edit .env and add your GROQ_API_KEY
```

### 3. Build and run

```bash
docker-compose up --build
```

### 4. Open the app

Navigate to **http://localhost** in your browser.

---



## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/analyze/` | Upload CV + job description, returns full analysis |
| POST | `/api/fetch-job/` | Fetch job description from URL |
| GET | `/api/health/` | Health check |

### POST `/api/analyze/`

**Form-data fields:**
- `cv_file` (file, required) — PDF file
- `job_description` (string) — Job description text
- `job_url` (string) — OR a URL to the job posting

---

## PDF Handling

The system handles:
- **Text-layer PDFs** — Fast direct extraction via PyMuPDF
- **Scanned PDFs / screenshots converted to PDF** — OCR via pytesseract at 300 DPI
- **Mixed PDFs** — Per-page detection; OCR only applied to sparse pages (< 50 chars)

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ Yes | Free API key from console.groq.com |
| `DEBUG` | No | Set to `True` for development (default: `False`) |

---

## Development (without Docker)

### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
GROQ_API_KEY=your_key python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm start
```

The React dev server proxies `/api/` to `http://localhost:8000`. The app should be available on `http://localhost`
