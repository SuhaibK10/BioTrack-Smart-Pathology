"""Patients router — CRUD + longitudinal trends."""
from fastapi import APIRouter
from models.schemas import PatientCreate
import services.store as store

router = APIRouter()


@router.get("/{name}/trends")
def patient_trends(name: str):
    """Return all biomarker trends across all reports for a patient."""
    return store.get_patient_trends(name)


@router.get("/")
def list_patients():
    return {"patients": [], "message": "Patient list coming soon"}


@router.post("/")
def create_patient(data: PatientCreate):
    return {"id": "demo-id", **data.model_dump()}
