# Sehat Saathi Backend (FastAPI)

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Run the server:
```bash
python main.py
# or
uvicorn main:app --reload
```

3. API will be available at `http://localhost:8000`
4. API docs at `http://localhost:8000/docs`

## Endpoints

- `GET /` - API status
- `GET /health` - Health check
- `POST /api/patients/login` - Patient login
- `POST /api/patients/signup` - Patient registration
- `GET /api/doctors` - Get doctors (optional ?specialization=)
- `GET /api/doctors/specializations` - Get all specializations
- `POST /api/appointments/join-queue` - Join doctor queue
- `GET /api/appointments/patient/{patient_id}` - Get patient appointments
- `GET /api/chemists` - Get all pharmacies

## Environment Variables

- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_KEY` - Your Supabase anon key

