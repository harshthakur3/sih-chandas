import React, { useState, useEffect, useRef } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface AnalysisResponse {
  original_input?: string;
  canonical?: string;
  syllables?: string[];
  tags?: string[];
  meter?: string;
  [key: string]: any;
}

export default function ChandasChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content:
        '🙏 नमस्ते। Namaste! I am your Chandas Analyzer assistant. Please share a Sanskrit shloka, and I will analyze its meter and provide insights in both Sanskrit and English.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [navExpanded, setNavExpanded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Animated background orbs
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const orbs: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
    }> = [];

    for (let i = 0; i < 30; i++) {
      orbs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: Math.random() * 0.3 - 0.15,
        speedY: Math.random() * 0.3 - 0.15,
        opacity: Math.random() * 0.3 + 0.1,
        color: ['#9b59b6', '#8e44ad', '#e1bee7'][Math.floor(Math.random() * 3)]
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      orbs.forEach(orb => {
        orb.x += orb.speedX;
        orb.y += orb.speedY;

        if (orb.x < 0 || orb.x > canvas.width) orb.speedX *= -1;
        if (orb.y < 0 || orb.y > canvas.height) orb.speedY *= -1;

        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.size, 0, Math.PI * 2);
        ctx.fillStyle = orb.color;
        ctx.globalAlpha = orb.opacity;
        ctx.shadowBlur = 15;
        ctx.shadowColor = orb.color;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const analyzeWithBackend = async (shloka: string): Promise<string> => {
    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ shloka }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data: AnalysisResponse = await response.json();
      
      // Log the response to console
      console.log('Backend Response:', data);

      // Format the response beautifully
      let formattedResponse = '📿 विश्लेषणम् (Analysis)\n\n';

      // Handle original input
      if (data.original_input) {
        formattedResponse += `Original Input:\n${data.original_input}\n\n`;
      }

      // Handle clean canonical text
      if (data.clean_canonical) {
        formattedResponse += `Clean Canonical Form:\n${data.clean_canonical}\n\n`;
      }

      // Handle syllables - check if it's an object or array
      if (data.syllables) {
        if (Array.isArray(data.syllables)) {
          formattedResponse += `Syllables:\n${data.syllables.join(' · ')}\n\n`;
        } else if (typeof data.syllables === 'object') {
          // Handle syllables as object with padas
          const syllableText = Object.entries(data.syllables)
            .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(' · ') : value}`)
            .join('\n');
          formattedResponse += `Syllables:\n${syllableText}\n\n`;
        }
      }

      // Handle pattern_binary
      if (data.pattern_binary) {
        formattedResponse += `Pattern (Binary):\n${data.pattern_binary}\n\n`;
      }

      // Handle pattern_pretty (Guru-Laghu)
      if (data.pattern_pretty) {
        formattedResponse += `Pattern (Guru-Laghu):\n${data.pattern_pretty}\n\n`;
      }

      // Handle chandas (meter) information
      if (data.chandas) {
        if (Array.isArray(data.chandas) && data.chandas.length > 0) {
          formattedResponse += `छन्दः (Chandas/Meter):\n${data.chandas.join(', ')}\n\n`;
        } else if (typeof data.chandas === 'string') {
          formattedResponse += `छन्दः (Chandas/Meter):\n${data.chandas}\n\n`;
        } else if (typeof data.chandas === 'object') {
          // Handle chandas as object
          if (data.chandas.exact_matches && Array.isArray(data.chandas.exact_matches)) {
            formattedResponse += `छन्दः (Chandas/Meter):\n${data.chandas.exact_matches.join(', ') || 'Unknown'}\n\n`;
          }
          if (data.chandas.pattern) {
            formattedResponse += `Pattern: ${data.chandas.pattern}\n\n`;
          }
        }
      }

      // Handle chanda_category
      if (data.chanda_category) {
        formattedResponse += `Chandas Category:\n${data.chanda_category}\n\n`;
      }

      // Handle explanation
      if (data.explanation) {
        let cleanExplanation = data.explanation;
        
        // If explanation is an object, convert it to a readable paragraph
        if (typeof data.explanation === 'object' && data.explanation !== null) {
          cleanExplanation = Object.entries(data.explanation)
            .map(([key, value]) => {
              if (typeof value === 'string') {
                return value;
              } else if (typeof value === 'object') {
                return JSON.stringify(value);
              }
              return String(value);
            })
            .join(' ')
            .replace(/\*\*/g, '') // Remove markdown bold markers
            .replace(/\n+/g, ' ') // Replace newlines with spaces
            .replace(/\s+/g, ' ') // Replace multiple spaces with single space
            .trim();
        } else {
          // If it's a string, clean it up
          cleanExplanation = String(data.explanation)
            .replace(/\*\*/g, '')
            .replace(/\n+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        }
        
        formattedResponse += `Explanation:\n${cleanExplanation}\n\n`;
      }

      // Handle warnings
      if (data.warning) {
        formattedResponse += `⚠️ Note:\n${data.warning}\n\n`;
      }

      return formattedResponse;
    } catch (error) {
      console.error('Backend analysis error:', error);
      throw error;
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const analysisResult = await analyzeWithBackend(input);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: analysisResult,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: '⚠️ क्षम्यताम् (Sorry)! There was an error analyzing the shloka. Please ensure the backend server is running on http://localhost:8000 and try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        type: 'bot',
        content:
          '🙏 नमस्ते। Namaste! I am your Chandas Analyzer assistant. Please share a Sanskrit shloka, and I will analyze its meter and provide insights in both Sanskrit and English.',
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-40" />

      {/* Vedic pattern overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative z-10 flex flex-col h-screen max-w-5xl mx-auto">
        {/* Header */}
        <header className="bg-gradient-to-r from-purple-900/50 to-indigo-900/50 backdrop-blur-xl border-b border-purple-500/30 p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full flex items-center justify-center text-2xl shadow-lg shadow-purple-500/50">
                ॐ
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
                  Chandas Analyzer
                </h1>
                <p className="text-purple-300 text-sm">छन्दः विश्लेषकः • Prosody Intelligence</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setNavExpanded(true)}
                className="px-4 py-2 bg-purple-600/30 hover:bg-purple-600/50 rounded-lg border border-purple-400/30 transition-all duration-300 flex items-center space-x-2"
              >
                <span className="text-sm">Menu</span>
              </button>

              <button
                onClick={clearChat}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg border border-purple-400/20 transition-all duration-300 text-sm"
              >
                Clear Chat
              </button>
            </div>
          </div>
        </header>

        {/* Fullscreen nav overlay */}
        {navExpanded && (
          <div className="fixed inset-0 z-50 bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-md flex flex-col items-center justify-center p-8">
            <button
              onClick={() => setNavExpanded(false)}
              className="absolute top-6 right-6 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10"
            >
              Close
            </button>

            <nav className="space-y-6 text-center">
              <a className="text-4xl font-semibold block cursor-pointer hover:text-purple-300 transition-colors">Home</a>
              <a className="text-4xl font-semibold block cursor-pointer hover:text-purple-300 transition-colors">Analyze Shloka</a>
              <a className="text-4xl font-semibold block cursor-pointer hover:text-purple-300 transition-colors">Settings</a>
              <a className="text-4xl font-semibold block cursor-pointer hover:text-purple-300 transition-colors">About</a>
            </nav>

            <p className="mt-12 text-sm text-purple-300/70">Press Esc or click Close to return to chat.</p>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              <div
                className={`max-w-3xl rounded-2xl p-4 shadow-lg ${
                  message.type === 'user'
                    ? 'bg-gradient-to-br from-purple-600 to-pink-600 ml-12'
                    : 'bg-white/10 backdrop-blur-xl border border-purple-500/30 mr-12'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {message.type === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center flex-shrink-0 text-sm">
                      🕉️
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    <p className="text-xs text-purple-300/60 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                  {message.type === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 text-sm">
                      🧘
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fadeIn">
              <div className="max-w-3xl rounded-2xl p-4 bg-white/10 backdrop-blur-xl border border-purple-500/30 mr-12">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-sm">
                    🕉️
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="bg-gradient-to-r from-purple-900/50 to-indigo-900/50 backdrop-blur-xl border-t border-purple-500/30 p-4">
          <div className="flex items-end space-x-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="श्लोकं लिखतु... (Enter your shloka here...)"
              className="flex-1 bg-white/5 border border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
              rows={2}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isTyping}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 hover:scale-105"
            >
              {isTyping ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
          <p className="text-xs text-purple-300/50 mt-2 text-center">
            Connected to backend at http://localhost:8000
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}} />
    </div>
  );
}