import { useState, useEffect } from 'react';
import {
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  Activity as ActivityIcon,
  Shield,
  Lock,
  Eye,
  Globe,
} from 'lucide-react';
import { generateSafetyScore, getDailyTip, generateRecentActivity } from '../utils';
import type { Activity } from '../types';

function SafetyScoreCard({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 80) return 'stroke-green-500';
    if (score >= 60) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  return (
    <div className="glass-card p-8 flex flex-col items-center">
      <div className="relative w-40 h-40 mb-4">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="currentColor"
            className="text-dark-200"
            strokeWidth="10"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            className={getColor()}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-white">{score}</span>
          <span className="text-sm text-gray-400">/ 100</span>
        </div>
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">Safety Score</h3>
      <p className="text-sm text-gray-400 text-center">
        {score >= 80 ? 'Your security posture is strong' : 'Room for improvement'}
      </p>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  trend,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  trend?: 'up' | 'down';
}) {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between">
        <Icon className="w-5 h-5 text-cyber-400" />
        {trend && (
          <TrendingUp
            className={`w-4 h-4 ${trend === 'up' ? 'text-green-400' : 'text-red-400 rotate-180'}`}
          />
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-sm text-gray-400">{label}</p>
      </div>
    </div>
  );
}

function DailyTipCard({ tip }: { tip: string }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-cyber-600/20 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-cyber-400" />
        </div>
        <div>
          <h3 className="font-semibold text-white mb-2">Daily Security Tip</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{tip}</p>
        </div>
      </div>
    </div>
  );
}

function ActivityItem({ activity }: { activity: Activity }) {
  const getIcon = () => {
    switch (activity.type) {
      case 'scan':
        return ShieldCheck;
      case 'password':
        return Lock;
      case 'url':
        return Globe;
      case 'privacy':
        return Eye;
      default:
        return ActivityIcon;
    }
  };

  const Icon = getIcon();

  const getRiskBadge = () => {
    if (!activity.risk) return null;
    const classes = {
      low: 'badge-success',
      medium: 'badge-warning',
      high: 'badge-danger',
    };
    return (
      <span className={classes[activity.risk]}>
        {activity.risk} risk
      </span>
    );
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-dark-300/30 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-dark-200 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-cyber-400" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium text-white truncate">{activity.title}</h4>
          {getRiskBadge()}
        </div>
        <p className="text-sm text-gray-400 truncate">{activity.description}</p>
      </div>
      <span className="text-xs text-gray-500 flex-shrink-0">{getTimeAgo(activity.timestamp)}</span>
    </div>
  );
}

function CategoryCard({
  icon: Icon,
  title,
  score,
  description,
}: {
  icon: React.ElementType;
  title: string;
  score: number;
  description: string;
}) {
  return (
    <div className="glass-card-hover p-5 cursor-pointer">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-dark-200 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-cyber-400" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-white">{title}</h4>
            <span className="text-sm font-semibold text-cyber-400">{score}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill bg-cyber-500"
              style={{ width: `${score}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2">{description}</p>
        </div>
      </div>
    </div>
  );
}

export function Dashboard() {
  const [safetyScore] = useState(generateSafetyScore);
  const [dailyTip] = useState(getDailyTip);
  const [recentActivity] = useState(generateRecentActivity);

  const categories = [
    {
      icon: Lock,
      title: 'Password Security',
      score: 85,
      description: 'Strong password practices',
    },
    {
      icon: Eye,
      title: 'Privacy Settings',
      score: 72,
      description: 'Review your privacy',
    },
    {
      icon: Shield,
      title: 'Threat Protection',
      score: 91,
      description: 'Active security measures',
    },
    {
      icon: Globe,
      title: 'Safe Browsing',
      score: 78,
      description: 'Secure online habits',
    },
  ];

  return (
    <div className="space-y-6 animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Security Dashboard</h1>
        <p className="text-gray-400">Monitor and improve your digital safety</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <SafetyScoreCard score={safetyScore} />
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={ShieldCheck} label="Threats Blocked" value={24} trend="up" />
          <StatCard icon={AlertTriangle} label="Active Alerts" value={3} />
          <StatCard icon={Lock} label="Passwords Secured" value={12} />
          <StatCard icon={Eye} label="Privacy Score" value="72%" trend="up" />
        </div>
      </div>

      <DailyTipCard tip={dailyTip} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="section-title">Security Categories</h2>
          <div className="space-y-3">
            {categories.map((cat, i) => (
              <CategoryCard key={i} {...cat} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="section-title">Recent Activity</h2>
          <div className="glass-card divide-y divide-dark-200/50">
            {recentActivity.map(activity => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
