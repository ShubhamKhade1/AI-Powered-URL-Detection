from app.ml.model import classifier
from app.features.extractor import extract_features

test_urls = [
    "https://www.google.com",
    "http://secure-update-apple.com.login.verify.userid-7832.com",
    "https://github.com",
    "http://free-money-now.info/claim"
]

for url in test_urls:
    features = extract_features(url)
    prediction = classifier.predict(features)
    print(f"URL: {url}")
    print(f"Verdict: {prediction['verdict']} | Risk Score: {prediction['risk_score']}%")
    print("-" * 40)
