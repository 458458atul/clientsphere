from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="ClientSphere Intelligence Service")

class LeadScoreRequest(BaseModel):
    first_name: str
    last_name: str
    email: str | None = None
    phone: str | None = None
    company_name: str | None = None

@app.get("/health")
def health_check():
    return {"status": "success", "message": "Intelligence service is running"}

@app.post("/api/v1/score-lead")
def score_lead(lead: LeadScoreRequest):
    """
    Calculate a lead score based on explainable factors.
    """
    score = 0
    factors = []

    # Factor 1: Email provided (Max 20 points)
    if lead.email:
        score += 20
        factors.append("Email provided: +20")

    # Factor 2: Phone provided (Max 30 points)
    if lead.phone:
        score += 30
        factors.append("Phone provided: +30")

    # Factor 3: Company Name provided (Max 50 points)
    if lead.company_name:
        score += 50
        factors.append("Company provided: +50")

    return {
        "status": "success",
        "data": {
            "lead_name": f"{lead.first_name} {lead.last_name}",
            "score": score,
            "factors": factors,
            "explanation": "Higher score means better quality lead."
        }
    }