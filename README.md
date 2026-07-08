# SmartFarm AI – Multi-Agent Smart Farming Advisor
### IBM Hackathon Competition-Winning MVP Scaffold

SmartFarm AI is an intelligent multi-agent agronomic advisor built on the **IBM Watsonx** ecosystem, designed to assist farmers with localized crop, soil, pest, weather, and financial projections.

---

## 🚀 Key Features & Capabilities

- **Multi-Agent Orchestration**: Seven specialized Granite-3.0 agents coordinate via a Hierarchical Supervisor pattern.
- **Computer Vision Diagnostics**: Preprocesses uploaded leaf images using OpenCV to extract spot counts and severity indices, which are then analyzed by the watsonx.ai Granite LLM.
- **FAO Penman-Monteith Irrigation**: Calculates exact crop water requirements in Liters/Hectare based on real-time weather forecasts and soil sensor feeds.
- **Government Schemes RAG**: A search vector database indexing local, state, and central agricultural grants, subsidies, and insurance documents.
- **Malayalam Vernacular Support**: Farmers can speak or read recommendations in local language using on-the-fly voice-transcription logic.
- **Responsive Dashboard**: Premium layout built with glassmorphism effects, responsive cards, and dynamic visual status graphs.

---

## 🛠️ Project Directory Structure

```text
smartfarm-ai/
├── backend/
│   ├── app/
│   │   ├── main.py                    # FastAPI Entrypoint
│   │   ├── config.py                  # API Credentials Configuration
│   │   ├── database.py                # Database connection handlers
│   │   ├── models.py                  # SQLAlchemy schemas
│   │   ├── schemas.py                 # Pydantic schemas
│   │   ├── routes/                    # API Routers (auth, advise, weather, pest, market, rag, voice)
│   │   └── services/                  # Business logics (watsonx.py, cv_service.py, rag_service.py)
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/                # Layout structures (Sidebar.jsx)
│   │   ├── pages/                     # Page modules (Dashboard, Chat, Crop, Pest, Weather, Market, Schemes, Planner)
│   │   ├── App.jsx
│   │   ├── index.css                  # UI styling tokens
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── langflow/
│   └── multi_agent_flow.json          # Langflow configuration export
├── deploy/
│   ├── Dockerfile                     # Multi-stage image build setup
│   └── deployment.yaml                # Kubernetes deployment configurations
└── README.md
```

---

## ⚙️ Running Locally

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)

### 1. Set Up the FastAPI Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
The backend API documentation will be available at [http://localhost:8000/docs](http://localhost:8000/docs).

### 2. Set Up the React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the SmartFarm AI dashboard.

---

## 🤖 Multi-Agent Routing Logic

1. **Farm Planning Agent (Supervisor)**: Orchestrates the user input, estimates costs, expected yield, gross revenue, net profit margins, and drafts the weekly farm calendar.
2. **Crop Advisory Agent**: Analyzes NPK and pH levels to recommend the top 3 most profitable, compatible crops.
3. **Weather & Irrigation Agent**: Integrates forecasts to calculate the daily Net Irrigation Requirement (NIR).
4. **Pest & Disease Detection Agent**: Employs OpenCV contour/HSV segmentations to isolate leaf lesions and prescribe treatments.
5. **Fertilizer Recommendation Agent**: Converts NPK deficiency values into exact recommended kilograms of Urea, SSP, and MOP.
6. **Government Scheme RAG Agent**: Searches government portals to retrieve eligible drip-irrigation or insurance plans.
7. **Market Intelligence Agent**: Pulls Mandi pricing trends and advises on warehousing vs. immediate selling.

---

## 🏆 IBM Hackathon Pitch Guidelines

To maximize your score with the judges:
1. **Highlight watsonx Granite-3.0**: Emphasize that Granite models offer robust multilingual capabilities (for Malayalam) and are trained with strict enterprise compliance (data safety/lineage).
2. **Demonstrate OpenCV + LLM Fusion**: Showcase how raw computer vision metrics are fed into the LLM as structured parameters, avoiding hallucination and grounding the AI's diagnosis.
3. **Pitch the Economic Impact**: Emphasize the supervisor's financial dashboard. Judges love solutions that show clear ROI, water savings (via FAO precision calculations), and direct cost reductions.
4. **Reference the Complete Specification**: Read the detailed system planning document located at [smartfarm_ai_architecture.md](file:///home/aiml2023/.gemini/antigravity/brain/7b17a164-de5e-4e57-bc12-b77f6386e7f4/smartfarm_ai_architecture.md).
