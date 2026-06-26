import { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  ShieldCheck,
  AlertCircle,
  Search,
  XCircle,
  CheckCircle,
  Clock,
  FileText,
  Lightbulb,
  ExternalLink,
  MessageSquareWarning,
  Zap,
  Lock,
  Eye,
  Globe,
} from 'lucide-react';
import { analyzeMessage } from '../utils';
import type { ThreatAnalysis } from '../types';

function RiskBadge({ level }: { level: ThreatAnalysis['riskLevel'] }) {
  const styles = {
    safe: 'bg-green-500/20 text-green-400 border-green-500/30',
    low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    critical: 'bg-red-500/20 text-red-400 border-red-500/30',
  };

  const labels = {
    safe: 'Safe',
    low: 'Low Risk',
    medium: 'Suspicious',
    high: 'High Risk',
    critical: 'Critical Risk',
  };

  return (
    <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border ${styles[level]}`}>
      {level === 'safe' && <CheckCircle className="w-4 h-4 mr-2" />}
      {(level === 'low' || level === 'medium') && <AlertTriangle className="w-4 h-4 mr-2" />}
      {(level === 'high' || level === 'critical') && <AlertCircle className="w-4 h-4 mr-2" />}
      {labels[level]}
    </span>
  );
}

function RiskMeter({ score }: { score: number }) {
  const getScoreColor = () => {
    if (score >= 70) return 'text-red-400';
    if (score >= 50) return 'text-orange-400';
    if (score >= 30) return 'text-yellow-400';
    if (score >= 15) return 'text-blue-400';
    return 'text-green-400';
  };

  const getScoreGradient = () => {
    if (score >= 70) return 'from-red-500 to-red-600';
    if (score >= 50) return 'from-orange-500 to-red-500';
    if (score >= 30) return 'from-yellow-500 to-orange-500';
    if (score >= 15) return 'from-blue-500 to-yellow-500';
    return 'from-green-500 to-blue-500';
  };

  const circumference = 2 * Math.PI * 80;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative">
      <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 180 180">
        <circle
          cx="90"
          cy="90"
          r="80"
          fill="none"
          stroke="currentColor"
          className="text-dark-200"
          strokeWidth="12"
        />
        <circle
          cx="90"
          cy="90"
          r="80"
          fill="none"
          stroke="url(#riskGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
        />
        <defs>
          <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className={getScoreColor().replace('text-', 'stop-')} stopOpacity="1" />
            <stop offset="100%" className={getScoreColor().replace('text-', 'stop-')} stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-5xl font-bold ${getScoreColor()}`}>{score}</span>
        <span className="text-gray-400 text-sm">Risk Score</span>
      </div>
    </div>
  );
}

function ThreatCard({ threat }: { threat: ThreatAnalysis['threats'][0] }) {
  const severityStyles = {
    high: 'border-red-500/30 bg-red-500/10',
    medium: 'border-yellow-500/30 bg-yellow-500/10',
    low: 'border-blue-500/30 bg-blue-500/10',
  };

  const severityIcons = {
    high: <XCircle className="w-5 h-5 text-red-400" />,
    medium: <AlertTriangle className="w-5 h-5 text-yellow-400" />,
    low: <AlertCircle className="w-5 h-5 text-blue-400" />,
  };

  return (
    <div className={`p-4 rounded-xl border ${severityStyles[threat.severity]}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{severityIcons[threat.severity]}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-white">{threat.type}</h4>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              threat.severity === 'high' ? 'bg-red-500/30 text-red-300' :
              threat.severity === 'medium' ? 'bg-yellow-500/30 text-yellow-300' :
              'bg-blue-500/30 text-blue-300'
            }`}>
              {threat.severity}
            </span>
          </div>
          <p className="text-sm text-gray-400 mb-2">{threat.description}</p>
          {threat.matchedKeywords && threat.matchedKeywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {threat.matchedKeywords.map((keyword, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded bg-dark-400 text-gray-400 font-mono">
                  "{keyword}"
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({ recommendation, index }: { recommendation: string; index: number }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-cyber-500/10 border border-cyber-500/20">
      <div className="w-6 h-6 rounded-full bg-cyber-600 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white">
        {index + 1}
      </div>
      <p className="text-sm text-gray-200">{recommendation}</p>
    </div>
  );
}

function DetectionCategory({ detail }: { detail: ThreatAnalysis['detectionDetails'][0] }) {
  const icons: Record<string, React.ElementType> = {
    'URL Analysis': Globe,
    'Phishing Indicators': Lock,
    'Urgency Detection': Zap,
    'Financial Risk': AlertTriangle,
    'Contact Information': Eye,
    'Email Analysis': FileText,
  };

  const Icon = icons[detail.category] || ShieldAlert;

  return (
    <div className="p-4 rounded-xl bg-dark-400/30 border border-dark-200/50">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-cyber-400" />
          <span className="text-sm font-medium text-white">{detail.category}</span>
        </div>
        <div className="flex items-center gap-2">
          {detail.detected ? (
            <span className="text-xs text-red-400">Detected</span>
          ) : (
            <span className="text-xs text-green-400">Clear</span>
          )}
          <div className="w-16 h-2 rounded-full bg-dark-200 overflow-hidden">
            <div
              className={`h-full rounded-full ${detail.confidence >= 80 ? 'bg-red-500' : detail.confidence >= 50 ? 'bg-yellow-500' : 'bg-green-500'}`}
              style={{ width: `${detail.confidence}%` }}
            />
          </div>
        </div>
      </div>
      {detail.indicators.length > 0 && (
        <div className="space-y-1">
          {detail.indicators.map((indicator, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-1.5 h-1.5 rounded-full bg-cyber-400" />
              {indicator}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ResultsCard({ analysis }: { analysis: ThreatAnalysis }) {
  const getLevelBg = () => {
    switch (analysis.riskLevel) {
      case 'safe': return 'border-green-500/30';
      case 'low': return 'border-blue-500/30';
      case 'medium': return 'border-yellow-500/30';
      case 'high': return 'border-orange-500/30';
      case 'critical': return 'border-red-500/30';
    }
  };

  return (
    <div className="space-y-6 animate-in">
      {/* Header Card */}
      <div className={`glass-card p-8 border ${getLevelBg()}`}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Analysis Results</h3>
          <RiskBadge level={analysis.riskLevel} />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-8">
          <RiskMeter score={analysis.riskScore} />

          <div className="flex-1 space-y-4">
            <div className="p-4 rounded-xl bg-dark-400/50">
              <p className="text-gray-200 leading-relaxed">{analysis.summary}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-dark-400/30">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  Analyzed
                </div>
                <span className="text-white font-medium">
                  {analysis.analyzedAt.toLocaleTimeString()}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-dark-400/30">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                  <FileText className="w-3.5 h-3.5" />
                  Message Length
                </div>
                <span className="text-white font-medium">{analysis.messageLength} chars</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Threats Section */}
      {analysis.threats.length > 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquareWarning className="w-5 h-5 text-cyber-400" />
            <h3 className="text-lg font-semibold text-white">
              Detected Threats ({analysis.threats.length})
            </h3>
          </div>
          <div className="space-y-3">
            {analysis.threats.map((threat, i) => (
              <ThreatCard key={i} threat={threat} />
            ))}
          </div>
        </div>
      )}

      {/* Detection Details */}
      {analysis.detectionDetails.length > 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-cyber-400" />
            <h3 className="text-lg font-semibold text-white">Detection Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysis.detectionDetails.map((detail, i) => (
              <DetectionCategory key={i} detail={detail} />
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-cyber-400" />
          <h3 className="text-lg font-semibold text-white">Recommendations</h3>
        </div>
        <div className="space-y-2">
          {analysis.recommendations.map((rec, i) => (
            <RecommendationCard key={i} recommendation={rec} index={i} />
          ))}
        </div>
      </div>

      {/* Safe Message */}
      {analysis.threats.length === 0 && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 text-green-400">
            <CheckCircle className="w-6 h-6" />
            <div>
              <h4 className="font-semibold">No Threats Detected</h4>
              <p className="text-sm text-gray-400">
                This message appears clean, but always trust your instincts.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ScamDetector() {
  const [message, setMessage] = useState('');
  const [analysis, setAnalysis] = useState<ThreatAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!message.trim()) return;

    setIsAnalyzing(true);
    setAnalysis(null);

    setTimeout(() => {
      const result = analyzeMessage(message);
      setAnalysis(result);
      setIsAnalyzing(false);
    }, 1200);
  };

  const handleClear = () => {
    setMessage('');
    setAnalysis(null);
  };

  const sampleMessages = [
    {
      label: 'Bank Phishing Attempt',
      message: 'URGENT: Your Chase account has been suspended due to unusual activity. Click here immediately to verify your identity and restore access: http://bit.ly/chase-verify. Act within 24 hours or lose access permanently.',
    },
    {
      label: 'OTP Request Scam',
      message: 'Hi, this is Amazon customer service. We detected unauthorized access to your account. To verify, please share the OTP we just sent to your phone. Your security code is needed to prevent account lockout.',
    },
    {
      label: 'Prize/Lottery Scam',
      message: 'CONGRATULATIONS! You have been selected as the WINNER of $1,000,000 USD in the Global Email Lottery! To claim your prize, send your full name, address, and bank details to: claims@lottery-intl.net',
    },
    {
      label: 'Fake Urgency Scam',
      message: 'Your PayPal account will be PERMANENTLY DELETED in the next 3 hours unless you verify immediately. Click: www.paypal-verify-account.tk/secure and enter your password.',
    },
    {
      label: 'Legitimate Message',
      message: 'Hey! Just confirming our meeting tomorrow at 3pm at the coffee shop on Main St. Let me know if you need directions!',
    },
  ];

  return (
    <div className="space-y-6 animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Scam Detector</h1>
        <p className="text-gray-400">
          Paste any SMS, email, or WhatsApp message to analyze for phishing, scams, and threats
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-cyber-400" />
              <h3 className="font-semibold text-white">Message Analyzer</h3>
            </div>

            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Paste your message here... We'll analyze it for phishing attempts, scams, suspicious links, and other security threats."
              className="input-field h-52 resize-none"
            />

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleAnalyze}
                disabled={!message.trim() || isAnalyzing}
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
                    Analyze Message
                  </>
                )}
              </button>
              <button onClick={handleClear} className="btn-secondary">
                Clear
              </button>
            </div>

            <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
              <Lock className="w-3.5 h-3.5" />
              <span>Your messages are analyzed locally and never stored</span>
            </div>
          </div>

          {/* Sample Messages */}
          <div className="glass-card p-6">
            <h3 className="font-semibold text-white mb-4">Try Sample Messages</h3>
            <div className="space-y-2">
              {sampleMessages.map((sample, i) => (
                <button
                  key={i}
                  onClick={() => setMessage(sample.message)}
                  className="w-full text-left px-4 py-3 rounded-xl bg-dark-400/50 hover:bg-dark-300/50
                             border border-dark-100/30 hover:border-cyber-500/30 transition-all duration-200
                             group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-200 group-hover:text-white">{sample.label}</span>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-cyber-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Detection Categories */}
          <div className="glass-card p-6">
            <h3 className="font-semibold text-white mb-4">What We Detect</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Zap, label: 'Fake Urgency' },
                { icon: Lock, label: 'OTP Requests' },
                { icon: Globe, label: 'Phishing Links' },
                { icon: AlertTriangle, label: 'Money Scams' },
                { icon: Eye, label: 'Data Phishing' },
                { icon: MessageSquareWarning, label: 'Brand Spoofing' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-dark-400/30">
                  <item.icon className="w-4 h-4 text-cyber-400" />
                  <span className="text-sm text-gray-300">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div>
          {analysis ? (
            <ResultsCard analysis={analysis} />
          ) : (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center min-h-[600px]">
              <div className="w-24 h-24 rounded-full bg-dark-200 flex items-center justify-center mb-6">
                <ShieldAlert className="w-12 h-12 text-cyber-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Ready to Analyze</h3>
              <p className="text-gray-400 max-w-sm mb-6">
                Paste a message to detect phishing attempts, scams, suspicious links, OTP requests,
                and other security threats with our advanced AI analysis.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="badge-info">Urgency Detection</span>
                <span className="badge-info">Link Analysis</span>
                <span className="badge-info">Phishing Check</span>
                <span className="badge-info">OTP Detection</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
