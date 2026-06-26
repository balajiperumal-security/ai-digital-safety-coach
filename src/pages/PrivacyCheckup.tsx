import { useState } from 'react';
import { Eye, ShieldCheck, AlertTriangle, CheckCircle, ChevronRight, Lock, Globe, Users, Smartphone } from 'lucide-react';
import type { PrivacyResult } from '../types';

interface Question {
  id: string;
  category: string;
  question: string;
  options: { value: number; label: string }[];
  icon: React.ElementType;
}

const questions: Question[] = [
  {
    id: '1',
    category: 'Social Media',
    question: 'How much personal information do you share on social media profiles?',
    icon: Users,
    options: [
      { value: 25, label: 'Everything is public' },
      { value: 50, label: 'Some details are private' },
      { value: 75, label: 'Most details are hidden' },
      { value: 100, label: 'Profile is private or minimal info' },
    ],
  },
  {
    id: '2',
    category: 'Account Security',
    question: 'How do you handle passwords across different accounts?',
    icon: Lock,
    options: [
      { value: 25, label: 'Same password everywhere' },
      { value: 50, label: 'A few variations' },
      { value: 75, label: 'Different passwords written down' },
      { value: 100, label: 'Password manager with unique passwords' },
    ],
  },
  {
    id: '3',
    category: 'Two-Factor Auth',
    question: 'How many of your accounts have two-factor authentication enabled?',
    icon: ShieldCheck,
    options: [
      { value: 25, label: 'None or very few' },
      { value: 50, label: 'Some accounts' },
      { value: 75, label: 'Most important accounts' },
      { value: 100, label: 'All accounts' },
    ],
  },
  {
    id: '4',
    category: 'Device Security',
    question: 'How do you protect your primary devices (phone, laptop)?',
    icon: Smartphone,
    options: [
      { value: 25, label: 'No password/PIN' },
      { value: 50, label: 'Simple unlock method' },
      { value: 75, label: 'PIN or pattern lock' },
      { value: 100, label: 'Biometric + strong password' },
    ],
  },
  {
    id: '5',
    category: 'Online Browsing',
    question: 'How do you browse publicly on the internet?',
    icon: Globe,
    options: [
      { value: 25, label: 'No precautions' },
      { value: 50, label: 'Avoid suspicious sites' },
      { value: 75, label: 'Private browsing mode' },
      { value: 100, label: 'VPN + privacy tools' },
    ],
  },
  {
    id: '6',
    category: 'Data Sharing',
    question: 'How do you handle app permissions and data requests?',
    icon: Eye,
    options: [
      { value: 25, label: 'Accept all permissions' },
      { value: 50, label: 'Review occasionally' },
      { value: 75, label: 'Reject suspicious requests' },
      { value: 100, label: 'Review all permissions regularly' },
    ],
  },
];

function QuestionCard({
  question,
  selectedValue,
  onSelect,
  questionNumber,
  totalQuestions,
}: {
  question: Question;
  selectedValue: number | null;
  onSelect: (value: number) => void;
  questionNumber: number;
  totalQuestions: number;
}) {
  return (
    <div className="glass-card p-8">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-cyber-400 text-sm font-medium">
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>
      <div className="progress-bar mb-6">
        <div
          className="progress-bar-fill bg-cyber-500"
          style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
        />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-cyber-600/20 flex items-center justify-center">
          <question.icon className="w-5 h-5 text-cyber-400" />
        </div>
        <span className="badge-info">{question.category}</span>
      </div>

      <h3 className="text-xl font-semibold text-white mb-6">{question.question}</h3>

      <div className="space-y-3">
        {question.options.map((option, i) => (
          <button
            key={i}
            onClick={() => onSelect(option.value)}
            className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center gap-3
              ${
                selectedValue === option.value
                  ? 'bg-cyber-600/20 border-cyber-500/50 text-white'
                  : 'bg-dark-400/30 border-dark-100/30 text-gray-300 hover:bg-dark-300/50 hover:border-dark-100/50'
              }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
                ${
                  selectedValue === option.value
                    ? 'border-cyber-400 bg-cyber-500'
                    : 'border-gray-500'
                }`}
            >
              {selectedValue === option.value && (
                <div className="w-2 h-2 rounded-full bg-white" />
              )}
            </div>
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultsCard({ score, categories }: { score: number; categories: PrivacyResult['categories'] }) {
  const getLevelColor = () => {
    if (score >= 75) return 'text-green-400';
    if (score >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getLevelLabel = () => {
    if (score >= 75) return 'Excellent';
    if (score >= 50) return 'Fair';
    return 'Needs Improvement';
  };

  const getLevelBg = () => {
    if (score >= 75) return 'bg-green-500/20';
    if (score >= 50) return 'bg-yellow-500/20';
    return 'bg-red-500/20';
  };

  return (
    <div className="space-y-6">
      <div className={`glass-card p-8 ${getLevelBg()}`}>
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-6 h-6 text-cyber-400" />
          <h3 className="text-lg font-semibold text-white">Privacy Score</h3>
        </div>

        <div className="text-center mb-4">
          <span className={`text-6xl font-bold ${getLevelColor()}`}>{score}</span>
          <span className="text-2xl text-gray-400"> / 100</span>
        </div>

        <div className="text-center">
          <span className={`text-lg font-medium ${getLevelColor()}`}>{getLevelLabel()}</span>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-semibold text-white mb-4">Category Scores</h3>
        <div className="space-y-4">
          {categories.map((cat, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300">{cat.name}</span>
                <span className="text-cyber-400 font-medium">{cat.score}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className={`progress-bar-fill ${
                    cat.score >= 75 ? 'bg-green-500' : cat.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${cat.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="font-semibold text-white mb-4">Recommendations</h3>
        <div className="space-y-3">
          {categories.flatMap(cat => cat.recommendations).slice(0, 5).map((rec, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-dark-400/30">
              <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm">{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PrivacyCheckup() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [result, setResult] = useState<PrivacyResult | null>(null);

  const handleSelect = (value: number) => {
    const questionId = questions[currentQuestion].id;
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        calculateResult(newAnswers);
      }
    }, 300);
  };

  const calculateResult = (allAnswers: Record<string, number>) => {
    const categoryScores: Record<string, { total: number; count: number }> = {};

    questions.forEach(q => {
      if (!categoryScores[q.category]) {
        categoryScores[q.category] = { total: 0, count: 0 };
      }
      categoryScores[q.category].total += allAnswers[q.id] || 0;
      categoryScores[q.category].count += 1;
    });

    const categories = Object.entries(categoryScores).map(([name, data]) => {
      const score = Math.round(data.total / data.count);
      const recommendations: string[] = [];

      if (name === 'Social Media' && score < 75) {
        recommendations.push('Review and restrict your social media privacy settings');
      }
      if (name === 'Account Security' && score < 75) {
        recommendations.push('Consider using a password manager for unique passwords');
      }
      if (name === 'Two-Factor Auth' && score < 75) {
        recommendations.push('Enable two-factor authentication on all accounts');
      }
      if (name === 'Device Security' && score < 75) {
        recommendations.push('Add a strong PIN or biometric lock to all devices');
      }
      if (name === 'Online Browsing' && score < 75) {
        recommendations.push('Use privacy tools and VPN when browsing');
      }
      if (name === 'Data Sharing' && score < 75) {
        recommendations.push('Regularly audit and revoke unnecessary app permissions');
      }

      return { name, score, recommendations };
    });

    const totalScore = Math.round(
      Object.values(allAnswers).reduce((a, b) => a + b, 0) / Object.values(allAnswers).length
    );

    setResult({ score: totalScore, categories, level: totalScore >= 75 ? 'excellent' : totalScore >= 50 ? 'fair' : 'poor' });
    setShowResults(true);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setResult(null);
  };

  return (
    <div className="space-y-6 animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Privacy Checkup</h1>
        <p className="text-gray-400">Assess your privacy practices and get personalized recommendations</p>
      </div>

      {showResults && result ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Checkup Complete!</h3>
            <p className="text-gray-400 mb-6">
              Review your privacy profile and take action on the recommendations.
            </p>
            <button onClick={handleRestart} className="btn-primary flex items-center gap-2">
              Take Checkup Again
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <ResultsCard score={result.score} categories={result.categories} />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <QuestionCard
            question={questions[currentQuestion]}
            selectedValue={answers[questions[currentQuestion].id] || null}
            onSelect={handleSelect}
            questionNumber={currentQuestion + 1}
            totalQuestions={questions.length}
          />

          <div className="space-y-4">
            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-4">Your Progress</h3>
              <div className="grid grid-cols-6 gap-2">
                {questions.map((q, i) => (
                  <div
                    key={q.id}
                    className={`h-2 rounded-full transition-colors duration-200
                      ${i < currentQuestion ? 'bg-cyber-500' : i === currentQuestion ? 'bg-cyber-400' : 'bg-dark-200'}
                    `}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-4">
                {Object.keys(answers).length} of {questions.length} questions answered
              </p>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Eye className="w-5 h-5 text-cyber-400" />
                <h3 className="font-semibold text-white">Why This Matters</h3>
              </div>
              <div className="space-y-3 text-sm text-gray-300">
                <p>
                  Your digital privacy protects you from identity theft, targeted attacks,
                  and unwanted data collection.
                </p>
                <p>
                  Each question helps identify areas where your personal information may be
                  at risk.
                </p>
                <p>
                  The recommendations provided will help strengthen your overall security
                  posture.
                </p>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-4">Previous Answers</h3>
              {Object.keys(answers).length === 0 ? (
                <p className="text-sm text-gray-500">No answers yet</p>
              ) : (
                <div className="space-y-2">
                  {questions.slice(0, currentQuestion).map(q => (
                    <div key={q.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-400 truncate max-w-[70%]">{q.category}</span>
                      <span className="text-cyber-400">{answers[q.id]}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
