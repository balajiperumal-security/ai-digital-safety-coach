import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldAlert,
  Key,
  Link,
  Eye,
  Bot,
  ShieldCheck,
} from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/scam-detector', icon: ShieldAlert, label: 'Scam Detector' },
  { path: '/password', icon: Key, label: 'Password Checker' },
  { path: '/url-analyzer', icon: Link, label: 'URL Analyzer' },
  { path: '/privacy', icon: Eye, label: 'Privacy Checkup' },
  { path: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-dark-500 border-r border-dark-200 flex flex-col z-50">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyber-600 flex items-center justify-center cyber-glow">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-white">AI Safety</h1>
            <p className="text-xs text-gray-400">Digital Coach</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'nav-link-active' : 'nav-link'
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-dark-200">
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>All systems protected</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
