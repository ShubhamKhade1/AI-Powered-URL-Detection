import React from 'react';
import { ShieldAlert, ShieldCheck, Info, AlertTriangle } from 'lucide-react';

const DetectionResult = ({ result }) => {
  if (!result) return null;

  const isSafe = result.verdict === 'Safe';
  const riskColor = isSafe ? 'text-emerald-400' : 'text-rose-500';
  const bgColor = isSafe ? 'bg-emerald-500/10' : 'bg-rose-500/10';
  const borderColor = isSafe ? 'border-emerald-500/20' : 'border-rose-500/20';

  return (
    <div className={`mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500 glass-panel p-8 ${borderColor} relative overflow-hidden`}>
      {/* Background ambient glow based on result */}
      <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 ${isSafe ? 'bg-emerald-500' : 'bg-rose-500'}`} />
      
      <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
        
        {/* Risk Score Gauge Area */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center p-6 bg-dark-900/50 rounded-2xl border border-slate-700/50 min-w-[200px]">
          <div className="relative mb-4">
            {isSafe ? (
              <ShieldCheck className={`w-16 h-16 ${riskColor}`} strokeWidth={1.5} />
            ) : (
              <ShieldAlert className={`w-16 h-16 ${riskColor}`} strokeWidth={1.5} />
            )}
          </div>
          <div className="text-4xl font-bold text-white mb-1">
            {result.risk_score}%
          </div>
          <div className={`text-sm font-medium tracking-wider uppercase ${riskColor}`}>
            Risk Score
          </div>
          <div className={`mt-4 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide ${bgColor} ${riskColor} border ${borderColor}`}>
            VERDICT: {result.verdict}
          </div>
        </div>

        {/* Details & AI Explanation */}
        <div className="flex-1 space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
              <Info className="w-5 h-5 text-primary-400" />
              AI Explanation
            </h3>
            <p className="text-slate-300 leading-relaxed bg-dark-900/40 p-5 rounded-2xl border border-slate-700/50">
              {result.explanation}
            </p>
          </div>

          <div>
             <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              Feature Analysis
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.entries(result.features || {})
                .filter(([key]) => key !== 'url_length') // Show only significant binary/count features for brevity
                .map(([key, value]) => (
                <div key={key} className="bg-dark-900/30 border border-slate-700/30 rounded-xl p-3">
                  <div className="text-xs text-slate-400 mb-1 capitalize truncate" title={key.replace(/_/g, ' ')}>
                    {key.replace(/_/g, ' ')}
                  </div>
                  <div className="text-slate-200 font-medium truncate">
                    {typeof value === 'number' && (value === 0 || value === 1) && ['uses_https', 'has_ip'].includes(key) 
                      ? (value === 1 ? 'Yes' : 'No') 
                      : value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetectionResult;
