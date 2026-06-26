import { useState } from 'react';
import {
  Key,
  ShieldCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  Lock,
  Zap,
} from 'lucide-react';
import { analyzePassword } from '../utils';
import type { PasswordAnalysis } from '../types';

function StrengthMeter({ analysis }: { analysis: PasswordAnalysis }) {
  const getStrengthColor = () => {
    switch (analysis.strength) {
      case 'excellent':
        return 'bg-green-500';
      case 'strong':
        return 'bg-green-400';
      case 'good':
        return 'bg-yellow-400';
      case 'fair':
        return 'bg-orange-400';
      case 'weak':
        return 'bg-red-500';
    }
  };

  const getStrengthWidth = () => {
    switch (analysis.strength) {
      case 'excellent':
        return 'w-full';
      case 'strong':
        return 'w-4/5';
      case 'good':
        return 'w-3/5';
      case 'fair':
        return 'w-2/5';
      case 'weak':
        return 'w-1/5';
    }
  };

  const getStrengthLabel = () => {
    switch (analysis.strength) {
      case 'excellent':
        return 'Excellent';
      case 'strong':
        return 'Strong';
      case 'good':
        return 'Good';
      case 'fair':
        return 'Fair';
      case 'weak':
        return 'Weak';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-400">Password Strength</span>
        <span className={`text-sm font-medium ${getStrengthColor().replace('bg-', 'text-')}`}>
          {getStrengthLabel()}
        </span>
      </div>
      <div className="h-3 rounded-full bg-dark-200 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${getStrengthColor()} ${getStrengthWidth()}`}
        />
      </div>
      <div className="text-center">
        <span className="text-4xl font-bold text-white">{analysis.score}</span>
        <span className="text-gray-400">/ 100</span>
      </div>
    </div>
  );
}

function CriteriaItem({ pass, label }: { pass: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-dark-400/30">
      {pass ? (
        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
      ) : (
        <XCircle className="w-5 h-5 text-gray-500 flex-shrink-0" />
      )}
      <span className={pass ? 'text-gray-200' : 'text-gray-500'}>{label}</span>
    </div>
  );
}

function SuggestionItem({ suggestion }: { suggestion: string }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-dark-400/30 border border-yellow-500/20">
      <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
      <span className="text-gray-300 text-sm">{suggestion}</span>
    </div>
  );
}

export function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);

  const handleCheck = () => {
    if (!password) return;
    const result = analyzePassword(password);
    setAnalysis(result);
  };

  const handleClear = () => {
    setPassword('');
    setAnalysis(null);
  };

  return (
    <div className="space-y-6 animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Password Health Checker</h1>
        <p className="text-gray-400">Evaluate your password strength and get security recommendations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Key className="w-5 h-5 text-cyber-400" />
              <h3 className="font-semibold text-white">Enter Password</h3>
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => {
                  setPassword(e.target.value);
                  if (analysis) {
                    setAnalysis(analyzePassword(e.target.value));
                  }
                }}
                placeholder="Type your password to analyze..."
                className="input-field pr-12"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-200 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleCheck}
                disabled={!password}
                className="btn-primary flex items-center gap-2 flex-1"
              >
                <ShieldCheck className="w-4 h-4" />
                Check Strength
              </button>
              <button onClick={handleClear} className="btn-secondary">
                Clear
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-4">
              Your password is analyzed locally and never sent to any server.
            </p>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-semibold text-white mb-4">Password Best Practices</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <Lock className="w-5 h-5 text-cyber-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-200">Use at least 12 characters</p>
                  <p className="text-gray-400 text-xs">Longer passwords are exponentially harder to crack</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Zap className="w-5 h-5 text-cyber-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-200">Mix character types</p>
                  <p className="text-gray-400 text-xs">Combine uppercase, lowercase, numbers, and symbols</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <ShieldCheck className="w-5 h-5 text-cyber-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-200">Use unique passwords</p>
                  <p className="text-gray-400 text-xs">Never reuse passwords across different accounts</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {analysis ? (
            <>
              <div className="glass-card p-6">
                <StrengthMeter analysis={analysis} />
              </div>

              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4">Security Criteria</h3>
                <div className="grid grid-cols-2 gap-2">
                  <CriteriaItem pass={analysis.length >= 8} label="8+ characters" />
                  <CriteriaItem pass={analysis.length >= 12} label="12+ characters" />
                  <CriteriaItem pass={analysis.hasUppercase} label="Uppercase letters" />
                  <CriteriaItem pass={analysis.hasLowercase} label="Lowercase letters" />
                  <CriteriaItem pass={analysis.hasNumbers} label="Numbers" />
                  <CriteriaItem pass={analysis.hasSymbols} label="Special characters" />
                </div>
              </div>

              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white">Estimated Crack Time</h3>
                  <span className="text-cyber-400 font-mono">{analysis.timeToCrack}</span>
                </div>
                <p className="text-sm text-gray-400">
                  Based on current computing power and password complexity. Using a GPU cluster,
                  some passwords can be cracked much faster.
                </p>
              </div>

              {analysis.suggestions.length > 0 && (
                <div className="glass-card p-6">
                  <h3 className="font-semibold text-white mb-4">Recommendations</h3>
                  <div className="space-y-2">
                    {analysis.suggestions.map((suggestion, i) => (
                      <SuggestionItem key={i} suggestion={suggestion} />
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-dark-200 flex items-center justify-center mb-4">
                <Key className="w-10 h-10 text-cyber-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Check Your Password</h3>
              <p className="text-gray-400 max-w-sm">
                Enter a password to see its strength, identify weaknesses, and get improvement
                suggestions.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
