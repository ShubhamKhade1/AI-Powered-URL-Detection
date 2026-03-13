import React, { useState } from 'react';
import { Search, Shield, Zap, Lock } from 'lucide-react';
import DetectionResult from './components/DetectionResult';

function App() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url) return;

    // Optional: Basic validation to grab URL from text if user pastes email snippet
    const urlPattern = /(https?:\/\/[^\s]+)/g;
    const extractedUrls = url.match(urlPattern);
    const targetUrl = extractedUrls ? extractedUrls[0] : url;

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: targetUrl })
      });

      if (!response.ok) {
        throw new Error('Analysis request failed');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Failed to connect to the analysis engine. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 bg-grid-pattern relative pb-20">
      {/* Dynamic Background Blurs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-900/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />

      <main className="max-w-5xl mx-auto px-6 pt-24 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-primary-500/10 text-primary-400 rounded-2xl mb-4 border border-primary-500/20 backdrop-blur-md">
            <Shield className="w-8 h-8" strokeWidth={1.5} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 tracking-tight">
            AI URL Detective
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light">
            Stay protected. Paste any URL or suspicious email text to detect phishing attempts using advanced Machine Learning and AI reasoning.
          </p>
        </div>

        {/* Input Form */}
        <div className="glass-panel p-2 pl-2 pr-2 pb-2 md:p-3 max-w-3xl mx-auto mb-12 relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500 to-indigo-500 rounded-3xl opacity-0 group-hover:opacity-20 blur transition duration-500" />
          <form className="relative flex flex-col md:flex-row gap-3 bg-dark-900/80 rounded-[1.25rem] p-2" onSubmit={handleAnalyze}>
            <div className="relative flex-1">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Paste URL or email text here..."
                className="input-field pl-14 bg-transparent border-none focus:ring-0 shadow-none text-lg h-16 w-full text-slate-200 placeholder:text-slate-500"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={!url || isLoading}
              className="btn-primary flex items-center justify-center gap-2 h-16 px-10 rounded-xl"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  <span>Analyze</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Error State */}
        {error && (
          <div className="max-w-3xl mx-auto mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
            <Shield className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Results Component */}
        <div className="max-w-4xl mx-auto">
          <DetectionResult result={result} />
        </div>

        {/* Feature Highlights when empty */}
        {!result && !isLoading && !error && (
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto opacity-60">
            {[
              { icon: Shield, title: "Phishing Detection", desc: "Trained Random Forest models flag deceptive domain patterns." },
              { icon: Zap, title: "Instant Analysis", desc: "Real-time extraction of URL features, TLS checks, and IP heuristics." },
              { icon: Lock, title: "AI Explainability", desc: "Gemini AI breaks down exactly why a link is deemed unsafe." }
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-3">
                <div className="p-3 rounded-full bg-slate-800/50 text-slate-300">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="text-slate-200 font-medium">{feature.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed max-w-[200px]">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
