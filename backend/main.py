"""
FastAPI Backend for Sehat Saathi
This will handle API communication between frontend and database
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import os
from supabase import create_client, Client

app = FastAPI(title="Sehat Saathi API", version="1.0.0")

# CORS middleware to allow frontend to communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Supabase client initialization
SUPABASE_URL = os.getenv("SUPABASE_URL", "https://knvkjrfmqtwxdnofnlqs.supabase.co")
SUPABASE_KEY = os.getenv("SUPABASE_KEY", "sb_publishable_oioyX_NpgfNOk1R-G8lRHw_eC1kgDVc")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Pydantic models for request/response
class PatientLogin(BaseModel):
    health_id: str

class PatientSignUp(BaseModel):
    name: str
    age: str
    aadhar_number: str
    phone_number: str
    current_address: str
    current_district: str

class AppointmentRequest(BaseModel):
    patient_id: str
    doctor_id: str

@app.get("/")
async def root():
    return {"message": "Sehat Saathi API is running", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

# Patient endpoints
@app.post("/api/patients/login")
async def patient_login(login_data: PatientLogin):
    """Authenticate patient by health ID"""
    try:
        response = supabase.table('patients').select('*').eq('unique_health_id', login_data.health_id).execute()
        if not response.data:
            raise HTTPException(status_code=404, detail="Patient not found")
        return {"success": True, "patient": response.data[0]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/patients/signup")
async def patient_signup(signup_data: PatientSignUp):
    """Register a new patient"""
    try:
        # Generate unique health ID
        import random
        import string
        health_id = f"SS-{''.join(random.choices(string.ascii_uppercase + string.digits, k=6))}"
        
        # Insert patient data
        patient_data = {
            **signup_data.dict(),
            "unique_health_id": health_id
        }
        
        response = supabase.table('patients').insert(patient_data).execute()
        return {"success": True, "health_id": health_id, "patient": response.data[0] if response.data else None}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Doctor endpoints
@app.get("/api/doctors")
async def get_doctors(specialization: Optional[str] = None):
    """Get list of doctors, optionally filtered by specialization"""
    try:
        query = supabase.table('doctors').select('*')
        if specialization:
            query = query.eq('specialization', specialization)
        response = query.execute()
        return {"success": True, "doctors": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/doctors/specializations")
async def get_specializations():
    """Get list of available specializations"""
    try:
        response = supabase.table('doctors').select('specialization').execute()
        specializations = list(set([doc['specialization'] for doc in response.data if doc.get('specialization')]))
        return {"success": True, "specializations": specializations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Appointment endpoints
@app.post("/api/appointments/join-queue")
async def join_queue(appointment: AppointmentRequest):
    """Join the queue for a doctor"""
    try:
        from datetime import date
        today = date.today().isoformat()
        
        # Check if already in queue
        existing = supabase.table('appointments').select('id').eq('patient_id', appointment.patient_id).eq('doctor_id', appointment.doctor_id).eq('appointment_date', today).in_('status', ['waiting', 'in_progress', 'confirmed']).execute()
        
        if existing.data:
            raise HTTPException(status_code=400, detail="Already in queue for this doctor today")
        
        # Get next token number
        latest = supabase.table('appointments').select('token_number').eq('doctor_id', appointment.doctor_id).eq('appointment_date', today).order('token_number', desc=True).limit(1).execute()
        next_token = (latest.data[0]['token_number'] if latest.data else 0) + 1
        
        # Create appointment
        appointment_data = {
            "patient_id": appointment.patient_id,
            "doctor_id": appointment.doctor_id,
            "appointment_date": today,
            "appointment_time": date.today().isoformat(),
            "status": "waiting",
            "token_number": next_token
        }
        
        response = supabase.table('appointments').insert(appointment_data).execute()
        return {"success": True, "token": next_token, "appointment": response.data[0] if response.data else None}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/appointments/patient/{patient_id}")
async def get_patient_appointments(patient_id: str):
    """Get all appointments for a patient"""
    try:
        response = supabase.table('appointments').select('*, doctors(name, specialization)').eq('patient_id', patient_id).order('created_at', desc=True).execute()
        return {"success": True, "appointments": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Chemist endpoints
@app.get("/api/chemists")
async def get_chemists():
    """Get list of all chemists/pharmacies"""
    try:
        response = supabase.table('chemists').select('id, pharmacy_name, address_line_1, city, pin_code, home_delivery_available, latitude, longitude').not_('latitude', 'is', None).not_('longitude', 'is', None).execute()
        return {"success": True, "chemists": response.data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

