import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, BookOpen, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/vedic-hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0614] via-[#0e0a18] to-[#12081c] text-slate-100 relative">
      {/* Background Image with Overlay - Applied to entire page */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-70  bg-fixed z-0"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden z-10">
        {/* Additional hero-specific overlay for emphasis */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/5 to-black/10" />
       
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
       
        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="mb-6 inline-block">
            <span className="text-amber-200 font-cormorant text-xl tracking-widest drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">॥ छन्दः शास्त्रम् ॥</span>
          </div>
         
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-cinzel font-bold mb-6 bg-gradient-to-r from-purple-400 via-purple-500 to-violet-500 bg-clip-text text-transparent leading-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
            Chandas Shastra
          </h1>
         
          <p className="text-2xl md:text-3xl font-cormorant text-purple-200 mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
            The Ancient Science of Sanskrit Prosody
          </p>
         
          <p className="text-lg md:text-xl font-cormorant text-slate-200/90 max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
            Discover the profound mathematical patterns hidden within Vedic poetry.
            Understanding the rhythm of <span className="text-primary-light font-semibold">laghu</span> (short) and <span className="text-primary-light font-semibold">guru</span> (long) syllables
            for the perfect recitation of ancient wisdom.
          </p>
         
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-cinzel text-lg px-8 py-6 rounded-xl shadow-[0_10px_40px_rgba(139,92,246,0.45)] hover:shadow-[0_12px_50px_rgba(139,92,246,0.6)] transition-all duration-300"
            >
              Explore the Science
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border border-purple-400/60 text-purple-200 hover:bg-purple-500/10 font-cinzel text-lg px-8 py-6 rounded-xl"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold mb-4 text-purple-100">
              What is Chandas Shastra?
            </h2>
            <div className="w-24 h-1 bg-amber-400 mx-auto rounded" />
          </div>
         
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-purple-400/50 shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white text-xl mb-4">🕉️</div>
              <h3 className="text-2xl font-cinzel font-semibold mb-4 text-purple-100 uppercase tracking-wide">The Science of Rhythm</h3>
              <p className="font-cormorant text-lg text-slate-200/90 leading-relaxed">
                Chandas Shastra, known as Prosody in English, is the ancient Vedic science that studies the rhythmic patterns in Sanskrit poetry.
                It classifies syllables as <span className="text-primary-light">laghu</span> (short) or <span className="text-primary-light">guru</span> (long),
                creating intricate patterns that define different types of chandas.
              </p>
            </Card>
           
            <Card className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-purple-400/50 shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white text-xl mb-4">📖</div>
              <h3 className="text-2xl font-cinzel font-semibold mb-4 text-purple-100 uppercase tracking-wide">Essential for Recitation</h3>
              <p className="font-cormorant text-lg text-slate-200/90 leading-relaxed">
                Understanding guru and laghu syllables is fundamental for proper pronunciation and correct recitation of poetry
                in the majority of Indian languages. The seven major Chandas identified in ancient literature form the foundation
                of this sophisticated system.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Pingala Section */}
      <section className="py-24 px-6 relative overflow-hidden z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
       
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold mb-4 text-purple-100">
              Acharya Pingala's Legacy
            </h2>
            <div className="w-24 h-1 bg-amber-400 mx-auto mb-6" />
            <p className="text-xl font-cormorant text-slate-200/90 max-w-3xl mx-auto">
              A Mathematical Masterpiece from Ancient India
            </p>
          </div>
         
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-purple-400/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] transition-all duration-300">
              <div className="text-5xl mb-4 text-center">🔢</div>
              <h3 className="text-xl font-cinzel font-semibold mb-3 text-center text-purple-100">Binary Numbers</h3>
              <p className="font-cormorant text-slate-200/90 text-center leading-relaxed">
                Pingala's work introduced binary number systems and conversion algorithms millennia before modern computing.
              </p>
            </Card>
           
            <Card className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-purple-400/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] transition-all duration-300">
              <div className="text-5xl mb-4 text-center">🔺</div>
              <h3 className="text-xl font-cinzel font-semibold mb-3 text-center text-purple-100">Meru Prastara</h3>
              <p className="font-cormorant text-slate-200/90 text-center leading-relaxed">
                The 'Pascal's Triangle' was described as Meru Prastara, 1,500 years before Pascal by the 10th-century commentator Halayudha.
              </p>
            </Card>
           
            <Card className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-purple-400/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] transition-all duration-300">
              <div className="text-5xl mb-4 text-center">∑</div>
              <h3 className="text-xl font-cinzel font-semibold mb-3 text-center text-purple-100">Combinatorics</h3>
              <p className="font-cormorant text-slate-200/90 text-center leading-relaxed">
                Advanced combinatorial mathematics and binomial coefficients were elegantly woven into the study of poetic meters.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="text-amber-300 font-cormorant text-2xl">॥ The Challenge ॥</span>
          </div>
         
          <h2 className="text-4xl md:text-5xl font-cinzel font-bold mb-8 text-purple-100">
            Identify Any Chandas
          </h2>
         
          <p className="text-xl font-cormorant text-slate-200/90 mb-12 leading-relaxed">
            Develop a program that correctly identifies the chandas of any given Shloka.
            Combining ancient wisdom with modern technology to preserve and understand
            the mathematical beauty of Sanskrit prosody.
          </p>
         
          <Card className="p-12 rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40">
            <p className="font-cormorant text-2xl text-purple-100 italic leading-relaxed mb-6">
              "Where mathematics meets poetry, and algorithms honor ancient wisdom."
            </p>
            <div className="text-accent text-3xl">✨</div>
          </Card>
        </div>
      </section>

      {/* Features Cards Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-cinzel font-bold mb-4 text-purple-100">
              Explore & Learn
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6" />
            <p className="text-xl font-cormorant text-slate-200/90 max-w-3xl mx-auto">
              Discover the tools and knowledge to master Sanskrit prosody
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Shloka Analyzer Card */}
            <Link to="/chandchat" className="group">
              <Card className="p-8 h-full rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-amber-300/70 transition-all duration-300 hover:shadow-[0_0_40px_rgba(251,191,36,0.25)] hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-cinzel font-semibold mb-4 text-purple-100">
                  Shloka Analyzer
                </h3>
                <p className="font-cormorant text-lg text-slate-200/90 leading-relaxed">
                  Analyze Sanskrit poetry, detect patterns, and classify Chandas instantly. Explore the rhythmic beauty of shlokas and understand their meter in detail.
                </p>
              </Card>
            </Link>

            {/* Knowledge Dashboard Card */}
            <Link to="/dashboard" className="group">
              <Card className="p-8 h-full rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-purple-300/70 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)] hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-cinzel font-semibold mb-4 text-purple-100">
                  Knowledge Dashboard
                </h3>
                <p className="font-cormorant text-lg text-slate-200/90 leading-relaxed">
                  Explore curated learning material, videos, and connections between Pascal, Chandas, and Sanskrit prosody. Dive deep into explanations and historical references.
                </p>
              </Card>
            </Link>

            {/* Indian Sages Card */}
            <Link to="/sages" className="group">
              <Card className="p-8 h-full rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-700/40 hover:border-blue-300/70 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.25)] hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-cinzel font-semibold mb-4 text-purple-100">
                  Indian Sages
                </h3>
                <p className="font-cormorant text-lg text-slate-200/90 leading-relaxed">
                  Discover mathematicians, poets, and philosophers who shaped Sanskrit prosody. Learn from their insights and contributions to rhythm, mathematics, and literature.
                </p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-purple-700/40 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-cormorant text-slate-300/90 text-lg mb-2">
            Preserving Ancient Wisdom Through Technology
          </p>
          <p className="font-cinzel text-amber-300 text-sm tracking-widest">
            छन्दः शास्त्रम्
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;