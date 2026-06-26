import { useState } from 'react';
import {
  Link,
  ShieldCheck,
  Search,
  Lock,
  Globe,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ExternalLink,
} from 'lucide-react';
import { analyzeURL } from '../utils';
import type { URLAnalysis } from '../types';

function SafetyScore({ analysis }: { analysis: URLAnalysis }) {
  const getScoreColor = () => {
    if (analysis.riskScore < 30) return 'text-green-400';
    if (analysis.riskScore < 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBg = () => {
    if (analysis.riskScore < 30) return 'bg-green-500/20';
    if (analysis.riskScore < 60) return 'bg-yellow-500/20';
    return 'bg-red-500/20';
  };

  return (
    <div className={`glass-card p-8 ${getScoreBg()}`}>
      <div className="flex items-center gap-2 mb-4">
        {analysis.isSafe ? (
          <>
            <CheckCircle className="w-6 h-6 text-green-400" />
            <span className="text-lg font-semibold text-green-400">Safe</span>
          </>
        ) : (
          <>
            <XCircle className="w-6 h-6 text-red-400" />
            <span className="text-lg font-semibold text-red-400">Potentially Unsafe</span>
          </>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-dark-400/50">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Risk Score</span>
          </div>
          <span className={`text-3xl font-bold ${getScoreColor()}`}>{analysis.riskScore}</span>
          <span className="text-gray-400"> / 100</span>
        </div>

        <div className="p-4 rounded-xl bg-dark-400/50">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
            <Lock className="w-4 h-4" />
            <span>HTTPS</span>
          </div>
          <div className="flex items-center gap-2">
            {analysis.hasHTTPS ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">Encrypted</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-red-400" />
                <span className="text-red-400 font-medium">Not Encrypted</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function IssueItem({ issue }: { issue: string }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
      <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
      <span className="text-gray-300 text-sm">{issue}</span>
    </div>
  );
}

function RecommendationItem({ recommendation }: { recommendation: string }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-cyber-500/10 border border-cyber-500/20">
      <CheckCircle className="w-5 h-5 text-cyber-400 flex-shrink-0 mt-0.5" />
      <span className="text-gray-300 text-sm">{recommendation}</span>
    </div>
  );
}

export function URLAnalyzer() {
  const [url, setUrl] = useState('');
  const [analysis, setAnalysis] = useState<URLAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!url.trim()) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      const result = analyzeURL(url);
      setAnalysis(result);
      setIsAnalyzing(false);
    }, 1200);
  };

  const handleClear = () => {
    setUrl('');
    setAnalysis(null);
  };

  return (
    <div className="space-y-6 animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">URL Safety Analyzer</h1>
        <p className="text-gray-400">Check any URL for security risks before visiting</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Link className="w-5 h-5 text-cyber-400" />
              <h3 className="font-semibold text-white">URL Analyzer</h3>
            </div>

            <div className="relative">
              <input
                type="url"
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="input-field"
              />
              <Globe className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleAnalyze}
                disabled={!url.trim() || isAnalyzing}
                className="btn-primary flex items-center gap-2 flex-1"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Analyze URL
                  </>
                )}
              </button>
              <button onClick={handleClear} className="btn-secondary">
                Clear
              </button>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-semibold text-white mb-4">What We Check</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Lock className="w-5 h-5 text-cyber-400" />
                <span className="text-gray-300">HTTPS encryption status</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Link className="w-5 h-5 text-cyber-400" />
                <span className="text-gray-300">URL shortener detection</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <AlertTriangle className="w-5 h-5 text-cyber-400" />
                <span className="text-gray-300">Brand impersonation check</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Globe className="w-5 h-5 text-cyber-400" />
                <span className="text-gray-300">Suspicious TLD identification</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-semibold text-white mb-4">Sample URLs to Test</h3>
            <div className="space-y-2">
              {[
                { label: 'Safe example', url: 'https://google.com' },
                { label: 'URL shortener', url: 'https://bit.ly/example' },
                { label: 'Suspicious domain', url: 'http://paypa1-secure.com/login' },
              ].map((sample, i) => (
                <button
                  key={i}
                  onClick={() => setUrl(sample.url)}
                  className="w-full text-left px-4 py-3 rounded-xl bg-dark-400/50 hover:bg-dark-300/50
                             border border-dark-100/30 transition-all duration-200 flex items-center justify-between"
                >
                  <span className="text-sm text-gray-200">{sample.label}</span>
                  <span className="text-xs text-gray-500 truncate max-w-[60%]">{sample.url}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {analysis ? (
            <>
              <SafetyScore analysis={analysis} />

              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-3">URL Details</h3>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-dark-400/50 flex items-center gap-2">
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                    <code className="text-sm text-cyber-400 break-all">{analysis.url}</code>
                  </div>
                  {analysis.domain !== 'Invalid' && (
                    <div className="text-sm">
                      <span className="text-gray-400">Domain: </span>
                      <span className="text-white">{analysis.domain}</span>
                    </div>
                  )}
                </div>
              </div>

              {analysis.issues.length > 0 && (
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-white mb-4">
                    Issues Found ({analysis.issues.length})
                  </h3>
                  <div className="space-y-2">
                    {analysis.issues.map((issue, i) => (
                      <IssueItem key={i} issue={issue} />
                    ))}
                  </div>
                </div>
              )}

              {analysis.recommendations.length > 0 && (
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-white mb-4">Recommendations</h3>
                  <div className="space-y-2">
                    {analysis.recommendations.map((rec, i) => (
                      <RecommendationItem key={i} recommendation={rec} />
                    ))}
                  </div>
                </div>
              )}

              {analysis.issues.length === 0 && (
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 text-green-400">
                    <CheckCircle className="w-6 h-6" />
                    <div>
                      <h3 className="font-semibold">No Issues Detected</h3>
                      <p className="text-sm text-gray-400">
                        This URL appears to be safe to visit.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-dark-200 flex items-center justify-center mb-4">
                <Link className="w-10 h-10 text-cyber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Enter a URL</h3>
              <p className="text-gray-400 max-w-sm">
                Paste any URL to check for security risks like suspicious domains,
                missing encryption, or potential impersonation attempts.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
