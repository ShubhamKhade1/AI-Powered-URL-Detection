import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

def generate_explanation(url: str, features: dict, ml_result: dict) -> str:
    """
    Uses Gemini API to generate a human-readable explanation of why a URL is safe or unsafe.
    """
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return "Mock Explanation: The model analyzed the URL length, domain features, and use of HTTPS to determine this verdict. (Set GEMINI_API_KEY in .env for real AI explanations)."
    
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-2.5-flash")
        
        prompt = f"""
        You are a cybersecurity expert analyzing a URL. I have run this URL through a machine learning classifier.
        Please provide a concise, plain-English explanation (max 3-4 sentences) suitable for a non-technical user, explaining why this URL might be safe or unsafe.
        
        URL: {url}
        Verdict: {ml_result['verdict']}
        Risk Score: {ml_result['risk_score']}%
        
        Extracted Features:
        - Uses HTTPS: {'Yes' if features.get('uses_https') else 'No'}
        - Has suspicious keywords: {features.get('has_suspicious_keywords')} keywords found
        - Number of subdomains: {features.get('num_subdomains')}
        - Unusual characters/IP present: {'Yes' if features.get('has_ip') or features.get('num_at_symbols') else 'No'}
        
        Explanation:
        """
        
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        return f"Gemini API Error: {str(e)}"
