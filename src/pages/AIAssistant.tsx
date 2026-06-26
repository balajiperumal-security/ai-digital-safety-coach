import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, ShieldCheck, Lock, AlertTriangle, Globe, Zap } from 'lucide-react';
import { getAIResponse } from '../utils';
import type { ChatMessage } from '../types';

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''} animate-in`}>
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
          ${isUser ? 'bg-cyber-600' : 'bg-dark-200'}`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-cyber-400" />
        )}
      </div>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3
          ${isUser ? 'bg-cyber-600 text-white' : 'bg-dark-300 text-gray-200'}`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label, onClick }: { icon: React.ElementType; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-400/50 border border-dark-100/30
                 hover:bg-dark-300/50 hover:border-cyber-500/30 transition-all duration-200 text-sm text-gray-300"
    >
      <Icon className="w-4 h-4 text-cyber-400" />
      {label}
    </button>
  );
}

export function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(content);
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const quickActions = [
    { icon: Lock, label: 'Password tips', query: 'How can I create a strong password?' },
    { icon: AlertTriangle, label: 'Phishing help', query: 'How do I spot phishing attempts?' },
    { icon: Globe, label: 'Public WiFi', query: 'Is public Wi-Fi safe to use?' },
    { icon: ShieldCheck, label: '2FA setup', query: 'Why should I use two-factor authentication?' },
    { icon: Zap, label: 'Malware protection', query: 'How can I protect against malware?' },
  ];

  return (
    <div className="space-y-6 animate-in h-[calc(100vh-8rem)]">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Cyber AI Assistant</h1>
        <p className="text-gray-400">Ask anything about cybersecurity and get expert guidance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        <div className="lg:col-span-2 flex flex-col">
          <div className="glass-card flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-16 h-16 rounded-full bg-cyber-600/20 flex items-center justify-center mb-4">
                    <Bot className="w-8 h-8 text-cyber-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Hello! I'm your Cyber Safety Assistant
                  </h3>
                  <p className="text-gray-400 mb-6 max-w-sm">
                    I can help you with questions about passwords, phishing, privacy,
                    malware protection, and more.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {quickActions.slice(0, 4).map((action, i) => (
                      <QuickAction
                        key={i}
                        icon={action.icon}
                        label={action.label}
                        onClick={() => sendMessage(action.query)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.map(message => (
                <MessageBubble key={message.id} message={message} />
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-dark-200 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-cyber-400" />
                  </div>
                  <div className="bg-dark-300 rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="p-4 border-t border-dark-200/50">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask about cybersecurity..."
                  className="input-field flex-1"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="btn-primary flex items-center justify-center w-12"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-4 overflow-y-auto">
          <div className="glass-card p-6">
            <h3 className="font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map((action, i) => (
                <QuickAction
                  key={i}
                  icon={action.icon}
                  label={action.label}
                  onClick={() => sendMessage(action.query)}
                />
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-semibold text-white mb-4">Popular Topics</h3>
            <div className="space-y-3 text-sm">
              <button
                onClick={() => sendMessage('What are the strongest password practices?')}
                className="w-full text-left p-3 rounded-lg bg-dark-400/30 hover:bg-dark-300/50 transition-colors"
              >
                <p className="text-gray-200 font-medium mb-1">Password Security</p>
                <p className="text-gray-500 text-xs">Creating and managing secure passwords</p>
              </button>
              <button
                onClick={() => sendMessage('How can I identify phishing emails?')}
                className="w-full text-left p-3 rounded-lg bg-dark-400/30 hover:bg-dark-300/50 transition-colors"
              >
                <p className="text-gray-200 font-medium mb-1">Phishing Prevention</p>
                <p className="text-gray-500 text-xs">Spot and avoid phishing attacks</p>
              </button>
              <button
                onClick={() => sendMessage('How do I protect my privacy online?')}
                className="w-full text-left p-3 rounded-lg bg-dark-400/30 hover:bg-dark-300/50 transition-colors"
              >
                <p className="text-gray-200 font-medium mb-1">Privacy Protection</p>
                <p className="text-gray-500 text-xs">Keep your data safe online</p>
              </button>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-cyber-400" />
              <h3 className="font-semibold text-white">Secure Chat</h3>
            </div>
            <p className="text-sm text-gray-400">
              All conversations are processed locally. Your questions and data are never stored or shared.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
