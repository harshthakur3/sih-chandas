import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Users, ArrowRight} from 'lucide-react';

interface Card {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  link: string;
}

export default function ChandasLanding() {
  const [scrollY, setScrollY] = useState<number>(0);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cards: Card[] = [
    {
      id: 'analyzer',
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Shloka Analyzer',
      description: 'Analyze Sanskrit poetry, detect patterns, and classify Chandas instantly. Explore the rhythmic beauty of shlokas and understand their meter in detail.',
      gradient: 'from-amber-500 to-orange-600',
      link: '/chandchat'
    },
    {
      id: 'dashboard',
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Knowledge Dashboard',
      description: 'Explore curated learning material, videos, and connections between Pascal, Chandas, and Sanskrit prosody. Dive deep into explanations and historical references.',
      gradient: 'from-purple-500 to-pink-600',
      link: '/dashboard'
    },
    {
      id: 'sages',
      icon: <Users className="w-8 h-8" />,
      title: 'Indian Sages',
      description: 'Discover mathematicians, poets, and philosophers who shaped Sanskrit prosody. Learn from their insights and contributions to rhythm, mathematics, and literature.',
      gradient: 'from-blue-500 to-cyan-600',
      link: '/sages'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob top-0 left-0"></div>
        <div className="absolute w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-0 right-0"></div>
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-0 left-1/2"></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-400 rounded-full opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <header className="text-center mb-20 pt-12">
          <div 
            className="inline-block mb-6 transform transition-transform duration-700"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            <span className="text-7xl">🌸</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent animate-gradient">
            Chandas Analyzer
          </h1>
          
          <p className="text-xl md:text-2xl text-amber-100 max-w-4xl mx-auto leading-relaxed mb-4">
            Unlock the rhythmic beauty of Sanskrit poetry with AI-powered prosody analysis.
          </p>
          <p className="text-lg md:text-xl text-amber-200/80 max-w-3xl mx-auto">
            Discover the ancient science of <span className="font-semibold text-amber-300">Chandas Shastra</span> through modern technology.
          </p>
        </header>

        {/* Quote Card */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl hover:shadow-amber-500/20 transition-all duration-500 hover:scale-[1.02]">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 p-1 mb-6 shadow-lg shadow-amber-500/50">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-4xl">
                  ∞
                </div>
              </div>
              <p className="text-lg md:text-xl text-amber-100 italic leading-relaxed">
                "An equation for me has no meaning, unless it expresses a thought of God."
              </p>
              <p className="text-amber-300 mt-4 font-semibold">— Srinivasa Ramanujan</p>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {cards.map((card, index) => (
            <div
              key={card.id}
              className="group relative"
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl"></div>
              
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:border-white/20 cursor-pointer h-full flex flex-col">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${card.gradient} mb-6 self-start shadow-lg`}>
                  {card.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-amber-100 group-hover:text-amber-300 transition-colors">
                  {card.title}
                </h3>
                
                <p className="text-amber-100/80 leading-relaxed mb-6 flex-grow">
                  {card.description}
                </p>
                
                {/* Plain <a> link */}
                <a
                  href={card.link}
                  className="flex items-center text-amber-300 group-hover:text-amber-400 transition-colors font-semibold"
                >
                  Explore
                  <ArrowRight className={`ml-2 w-5 h-5 transition-transform duration-300 ${hoveredCard === card.id ? 'translate-x-2' : ''}`} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="text-center text-amber-200/60 text-sm">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
            <span>⚡</span>
            <span>Powered by FastAPI, Groq AI, and Ancient Sanskrit Wisdom</span>
            <span>✨</span>
          </div>
        </footer>
      </div>

      {/* Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-20px); opacity: 0.6; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}} />
    </div>
  );
}
