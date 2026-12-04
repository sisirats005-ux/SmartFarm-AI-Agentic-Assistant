# SmartFarm AI Agentic Assistant

AI-powered farming assistant: crop guidance, weather insights and an agentic chat helper in one place.

[Live Demo](https://smartfarm-ai-agentic-assistant.vercel.app/)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Python_3.11-009688?logo=fastapi&logoColor=white)
![IBM watsonx](https://img.shields.io/badge/IBM-watsonx.ai-052FAD)



The backend runs on a free tier, so the first load may take up to a minute after a period of inactivity.

## Overview

SmartFarm AI helps farmers get quick, practical answers. Register an account, ask questions, and the assistant combines retrieval over a farming knowledge base with live weather data and IBM watsonx.ai responses.

## Screenshots

Add screenshots to a `screenshots/` folder and link them here.

## Features

- User accounts with secure password hashing and token-based login
- Agentic AI assistant for farming questions
- Retrieval over a built-in farming knowledge base
- Weather data through OpenWeather
- Demo mode with mock responses when API keys are not set
- Responsive React interface

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Axios |
| Backend | Python, FastAPI, Uvicorn |
| AI | IBM watsonx.ai (with mock fallback) |
| Database | SQLite |
| Deployment | Vercel (frontend), Render (backend) |

## Run locally

Requires Python 3.11 and Node.js 18+.

### Backend

```bash
git clone https://github.com/sisirats005-ux/SmartFarm-AI-Agentic-Assistant.git
cd SmartFarm-AI-Agentic-Assistant/backend
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API docs: http://127.0.0.1:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `SECRET_KEY` | Backend | Required. Use a long random value |
| `WATSONX_API_KEY`, `WATSONX_PROJECT_ID` | Backend | Optional. Enable watsonx.ai responses |
| `OPENWEATHER_API_KEY` | Backend | Optional. Enable live weather |
| `VITE_API_BASE_URL` | Frontend | Backend URL ending in `/api/v1` |

Without the optional keys, the app falls back to mock responses.

## Deployment

- **Backend (Render):** root directory `backend`, build `pip install -r requirements.txt`, start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`, with `PYTHON_VERSION=3.11.9`
- **Frontend (Vercel):** root directory `frontend`, Vite preset, with `VITE_API_BASE_URL` set to the Render URL plus `/api/v1`

## Project structure

```
├── backend/     # FastAPI app, routes, AI and retrieval logic
├── frontend/    # React + Vite interface
├── deploy/      # Deployment configuration
└── langflow/    # Flow definitions
```

## Notes

- On the free tier, SQLite data resets when the backend restarts.
- AI responses are guidance and do not replace advice from an agricultural expert.

## Author

Sisira TS, AI & ML Engineering student, Kerala, India
[GitHub](https://github.com/sisirats005-ux) · [LinkedIn](https://www.linkedin.com/in/sisirats/)
