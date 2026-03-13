import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import numpy as np
import os
import pickle

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'rf_model.pkl')

class URLClassifier:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.is_trained = False
        
        # Try to load existing model
        if os.path.exists(MODEL_PATH):
            try:
                with open(MODEL_PATH, 'rb') as f:
                    self.model = pickle.load(f)
                self.is_trained = True
                print("Loaded trained model.")
            except Exception as e:
                print(f"Error loading model: {e}")
                self._train_model()
        else:
            self._train_model()

    def _train_model(self):
        """Trains the model using the real dataset in dataset_phishing.csv."""
        print("Training model with dataset_phishing.csv...")
        
        script_dir = os.path.dirname(__file__)
        dataset_path = os.path.join(script_dir, 'dataset_phishing.csv')
        
        if not os.path.exists(dataset_path):
            print(f"Error: Dataset not found at {dataset_path}")
            return
            
        # load data
        df = pd.read_csv(dataset_path)
        
        # We only really need 'url' and 'status' (legitimate/phishing)
        if 'url' not in df.columns or 'status' not in df.columns:
            print("Error: Dataset must contain 'url' and 'status' columns.")
            return
            
        print(f"Dataset loaded. Total rows: {len(df)}")
        
        # Import extractor here to avoid circular imports if needed
        import sys
        # ensure app module can be found
        app_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        if app_dir not in sys.path:
            sys.path.append(os.path.dirname(app_dir)) # root dir containing 'app'
            
        from app.features.extractor import extract_features
        
        print("Extracting features from URLs... this might take a minute.")
        # Apply extractor to each URL
        features_list = df['url'].apply(extract_features).tolist()
        
        # Create X (features DataFrame)
        X = pd.DataFrame(features_list)
        
        # Create y (labels)
        # 'legitimate' -> 0, 'phishing' -> 1
        y = (df['status'] == 'phishing').astype(int)
        
        print(f"Training RandomForest model on {len(X)} samples with {len(X.columns)} features...")
        self.model.fit(X, y)
        self.is_trained = True
        
        # Save model
        with open(MODEL_PATH, 'wb') as f:
            pickle.dump(self.model, f)
        print("Model trained and saved successfully.")

    def predict(self, features_dict: dict) -> dict:
        """Predicts whether a URL is safe or phishing based on its features."""
        # Ensure correct order mapping based on synthetic data structure
        feature_names = ['url_length', 'uses_https', 'has_ip', 'num_subdomains', 'num_at_symbols', 'num_hyphens_domain', 'has_suspicious_keywords']
        
        # Convert to DataFrame to match training data structure and suppress warnings
        features_df = pd.DataFrame([features_dict], columns=feature_names)
        
        # Get probabilities (predict_proba returns [[prob_0, prob_1]])
        probs = self.model.predict_proba(features_df)[0]
        risk_score = float(probs[1]) # Probability of being class 1 (Phishing)
        
        verdict = "Unsafe" if risk_score > 0.5 else "Safe"
        
        return {
            "verdict": verdict,
            "risk_score": round(risk_score * 100, 2), # format as percentage 0-100
        }

classifier = URLClassifier()
