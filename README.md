# SmartFarm AI – Intelligent Farming Advisor

SmartFarm AI is an AI-powered smart farming platform that helps farmers make informed agricultural decisions using IBM watsonx.ai, IBM Granite models, LangFlow, Retrieval-Augmented Generation (RAG), and modern web technologies.

The platform provides personalized crop recommendations, weather insights, pest and disease diagnosis, market intelligence, and government scheme assistance through an intelligent multi-agent architecture.

---

# Features

- AI-powered crop recommendations
- Weather forecasting and irrigation planning
- Pest and disease detection from crop images
- Government schemes recommendation using RAG
- Market price analysis and insights
- Farm planning and advisory dashboard
- Multi-agent workflow using LangFlow
- Modern responsive React dashboard

---

# Technology Stack

### AI & Machine Learning
- IBM watsonx.ai
- IBM Granite 4.0 8B Instruct
- LangFlow
- Retrieval-Augmented Generation (RAG)
- ChromaDB

### Backend
- FastAPI
- Python
- SQLAlchemy

### Frontend
- React
- Vite
- Tailwind CSS

### Database
- SQLite
- ChromaDB (Vector Database)

---

# Project Structure

```text
smartfarm-ai/
├── backend/
├── frontend/
├── deploy/
├── langflow/
├── app.json
├── README.md
├── project.pptx
└── ps.pdf
```

---

# AI Agents

The platform uses multiple specialized AI agents:

- Crop Advisory Agent
- Weather & Irrigation Agent
- Pest & Disease Detection Agent
- Market Intelligence Agent
- Government Schemes Agent
- Farm Planning Agent

These agents collaborate through LangFlow to generate personalized recommendations for farmers.

---

# Running the Project

## Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend URL

```
http://localhost:8000
```

API Documentation

```
http://localhost:8000/docs
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend URL

```
http://localhost:3000
```

---

# Project Workflow

```
Farmer
     │
     ▼
React Frontend
     │
     ▼
FastAPI Backend
     │
     ▼
LangFlow Multi-Agent System
     │
     ▼
IBM watsonx.ai + Granite 4.0
     │
     ▼
RAG + ChromaDB
     │
     ▼
Weather API • Market Data • Government Schemes
     │
     ▼
Personalized Smart Farming Recommendations
```

---

# Future Enhancements

- IoT sensor integration
- Drone-based crop monitoring
- Wearable and smart farming device integration
- Predictive analytics for crop yield

---

