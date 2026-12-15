# MediScan

Final Year Project: a mobile app that scans medicines, backed by a FastAPI + AI/ML server.

```
MediScan-FYP/
├── mobile/    Expo (React Native) app
├── backend/   FastAPI + AI/ML
└── docs/      Diagrams and screenshots for the report
```

## Mobile app

```bash
cd mobile
npm install
npx expo start
```

## Backend

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```
