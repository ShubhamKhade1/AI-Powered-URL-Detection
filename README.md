# AI-Powered URL Detection Systems

A full-stack web application designed to detect malicious and phishing URLs leveraging machine learning and AI-generated explanations. 

The system provides dual analysis:
1. **Machine Learning Classification**: A traditional scikit-learn model evaluates URL features for phishing characteristics.
2. **Generative AI Explanation**: Integration with Google Gemini provides plain-text, human-readable explanations about why a URL is flagged, offering valuable context on potential threats.

## 🚀 Features

- **Predictive ML Backend**: Scikit-learn based predictive models for fast URL classification.
- **AI Explainer**: Uses the Gemini API to explain the characteristics of malicious and phishing URLs.
- **Modern Frontend**: Built with React and Vite for a seamless and responsive user interface.
- **FastAPI Core**: A high-performance Python backend server using FastAPI.
- **Dockerized Environment**: Full `docker-compose` support for running the frontend and backend together effortlessly.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Node.js
- **Backend**: Python 3.11, FastAPI, Uvicorn
- **Machine Learning**: scikit-learn, pandas
- **LLM/AI**: `google-generativeai` 
- **Utilities**: `python-dotenv`, `tldextract`, `urllib3`
- **Deployment**: Docker, Docker Compose

## 📦 Project Structure

```text
├── backend/
│   ├── app/                 # FastAPI application and routes
│   │   ├── features/        # Feature extraction logic for URLs
│   │   ├── llm/             # Gemini API integration (explainer.py)
│   │   ├── ml/              # Machine learning models and predictions
│   │   └── main.py          # Entry point for the backend server
│   ├── requirements.txt     # Python dependencies
│   └── Dockerfile           # Backend container setup
├── frontend/
│   ├── src/                 # React UI components and pages
│   ├── package.json         # Node.js dependencies
│   └── Dockerfile           # Frontend container setup
└── docker-compose.yml       # Configuration for full-stack deployment
```

## ⚙️ Local Development Setup

### Backend (FastAPI)

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set your Gemini API key in `backend/.env`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
5. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   > API Documentation will be available at: http://localhost:8000/docs

### Frontend (React + Vite)

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   > The application will be accessible at http://localhost:5173/ (or the port specified by Vite in the terminal).

## 🐳 Docker Deployment

To run the entire stack (both frontend and backend) simultaneously using Docker:

1. Ensure Docker Desktop is running.
2. From the root directory, build and start the containers:
   ```bash
   docker-compose up --build
   ```
3. The frontend will be available at `http://localhost:5173` and the backend cleanly mapped on `http://localhost:8000`.

## 🔒 Environment Variables

Ensure you create a `.env` file within the `backend/` directory:

```properties
GEMINI_API_KEY=your_personal_api_key
```

## 🤝 Contributing
Contributions are always welcome. Please feel free to raise an issue or submit a pull request!
