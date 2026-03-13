from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import os
from dotenv import load_dotenv

from app.features.extractor import extract_features
from app.ml.model import classifier
from app.llm.explainer import generate_explanation

# Set up environment variables
load_dotenv()

app = FastAPI(title="AI-Powered URL Detection API")

# Add CORS so our frontend can access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class URLRequest(BaseModel):
    url: str

@app.get("/")
def read_root():
    return {"message": "URL Detection API is running. Send POST to /analyze"}

@app.post("/analyze")
async def analyze_url(request: URLRequest):
    # 1. Extract features
    features = extract_features(request.url)
    
    # 2. Get ML prediction
    ml_result = classifier.predict(features)
    
    # 3. Get LLM explanation
    explanation = generate_explanation(request.url, features, ml_result)
    
    return {
        "url": request.url,
        "features": features,
        "verdict": ml_result['verdict'],
        "risk_score": ml_result['risk_score'],
        "explanation": explanation
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
