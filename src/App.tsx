import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { ScamDetector } from './pages/ScamDetector';
import { PasswordChecker } from './pages/PasswordChecker';
import { URLAnalyzer } from './pages/URLAnalyzer';
import { PrivacyCheckup } from './pages/PrivacyCheckup';
import { AIAssistant } from './pages/AIAssistant';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark-600 text-gray-100 flex">
        <Sidebar />
        <main className="flex-1 ml-64 p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scam-detector" element={<ScamDetector />} />
            <Route path="/password" element={<PasswordChecker />} />
            <Route path="/url-analyzer" element={<URLAnalyzer />} />
            <Route path="/privacy" element={<PrivacyCheckup />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
