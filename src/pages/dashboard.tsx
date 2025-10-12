import React from 'react';
import { DraggableCardDemo } from "@/comp/drag";
import { FocusCardsDemo } from "@/comp/card1";

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-950 via-purple-900 to-purple-800 text-amber-50 font-serif relative overflow-hidden">
      {/* Decorative Sanskrit Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 text-8xl text-amber-300 transform rotate-12">॥</div>
        <div className="absolute top-32 right-20 text-6xl text-amber-300">ॐ</div>
        <div className="absolute top-64 left-1/4 text-7xl text-amber-300 transform -rotate-6">श्री</div>
        <div className="absolute bottom-40 right-1/3 text-9xl text-amber-300 transform rotate-45">१</div>
        <div className="absolute top-96 right-10 text-5xl text-amber-300">गुरु</div>
        <div className="absolute bottom-20 left-20 text-7xl text-amber-300 transform -rotate-12">लघु</div>
        <div className="absolute top-1/2 left-10 text-6xl text-amber-300">॰</div>
        <div className="absolute bottom-1/3 right-1/4 text-8xl text-amber-300 transform rotate-90">छन्द</div>
      </div>

      {/* Mathematical Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="1" fill="#FCD34D" opacity="0.3"/>
            </pattern>
            <pattern id="diagonal" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="20" x2="40" y2="20" stroke="#FCD34D" strokeWidth="0.5" opacity="0.2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
          <rect width="100%" height="100%" fill="url(#diagonal)"/>
        </svg>
      </div>

      {/* Hero Section with Binary Pattern */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-1/4 text-amber-300/20 font-mono text-sm">
            101010 → गुरुलघु<br/>110011 → गुगुलघु
          </div>
          <div className="absolute top-40 right-1/4 text-amber-300/20 font-mono text-xs">
            C(n,k) = n!/(k!(n-k)!)
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 sm:py-32">
          <div className="text-center space-y-8">
            <div className="inline-block relative">
              <span className="text-7xl sm:text-8xl mb-4 inline-block">📚</span>
              <div className="absolute -top-4 -right-4 text-4xl animate-pulse">✨</div>
              <div className="absolute -bottom-4 -left-4 text-3xl animate-bounce">🔢</div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-6xl sm:text-8xl font-bold text-amber-50 leading-tight">
                छन्दः शास्त्रम्
              </h1>
              <p className="text-2xl sm:text-3xl text-amber-300 font-light italic">
                Chandas Shastra
              </p>
              <div className="flex items-center justify-center gap-4 text-xl sm:text-2xl text-amber-100/80">
                <span>Binary Prosody</span>
                <span className="text-amber-300">×</span>
                <span>Vedic Mathematics</span>
                <span className="text-amber-300">×</span>
                <span>Meru Prastara</span>
              </div>
            </div>
            
            <div className="w-64 h-1.5 bg-gradient-to-r from-transparent via-amber-300 to-transparent mx-auto my-8" />
            
            <p className="text-xl sm:text-2xl text-amber-100/90 max-w-4xl mx-auto leading-relaxed font-light">
              Where Ancient Sanskrit Prosody Meets Mathematical Brilliance
            </p>

            {/* Meru Prastara Visual */}
            <div className="pt-8 font-mono text-amber-300/60 text-sm">
              <div className="flex justify-center">1</div>
              <div className="flex justify-center gap-4">1 1</div>
              <div className="flex justify-center gap-4">1 2 1</div>
              <div className="flex justify-center gap-4">1 3 3 1</div>
              <div className="flex justify-center gap-4">1 4 6 4 1</div>
            </div>
          </div>
        </div>
      </div>

      {/* Knowledge Stats Bar */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "200+", label: "Meters Documented", icon: "📖" },
            { number: "3rd BCE", label: "Pingala's Era", icon: "⏳" },
            { number: "1000+", label: "Years Before Pascal", icon: "△" },
            { number: "Binary", label: "Pattern System", icon: "💻" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center group cursor-pointer">
              <div className="bg-purple-900/40 backdrop-blur-sm rounded-xl border border-purple-700 p-6 hover:border-amber-300/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-300/20">
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{stat.icon}</div>
                <div className="text-3xl font-bold text-amber-300 mb-1">{stat.number}</div>
                <div className="text-sm text-amber-100/70">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Introduction Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-purple-900/40 backdrop-blur-sm rounded-2xl border border-purple-700/50 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 text-9xl text-amber-300/5 font-bold">ॐ</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-amber-300 mb-6 text-center">
            The Science of Sacred Rhythm
          </h2>
          <div className="space-y-6 text-lg text-amber-50/90 leading-relaxed">
            <p>
              Chandas Shastra (Prosody) represents one of humanity's earliest systematic approaches to 
              pattern recognition and combinatorics. Using syllabic weights —
              <span className="font-bold text-amber-300 mx-1">laghu (⏤)</span> (short) and
              <span className="font-bold text-amber-300 mx-1">guru (—)</span> (long) — ancient scholars 
              encoded poetic meters into what we now recognize as binary patterns.
            </p>
            <div className="grid md:grid-cols-2 gap-6 pt-4">
              <div className="bg-purple-800/40 rounded-lg p-6 border border-purple-700/50">
                <h3 className="text-xl font-bold text-amber-300 mb-3">🎭 Linguistic Beauty</h3>
                <p className="text-base text-amber-100/80">
                  The arrangement determines meter (chandas), essential for pronunciation and recitation 
                  across Vedic hymns, classical poetry, and temple inscriptions.
                </p>
              </div>
              <div className="bg-purple-800/40 rounded-lg p-6 border border-purple-700/50">
                <h3 className="text-xl font-bold text-amber-300 mb-3">🔢 Mathematical Marvel</h3>
                <p className="text-base text-amber-100/80">
                  Pingala's algorithms describe binary enumeration, recursion, and place-value arithmetic—
                  predating similar European discoveries by over 1,500 years.
                </p>
              </div>
            </div>
            <p className="text-base text-amber-100/80 pt-4">
              The <span className="font-bold text-amber-300">Meru Prastara</span> (Mount Meru's Staircase) 
              organizes binomial coefficients in triangular form—the Indian antecedent of Pascal's Triangle, 
              documented more than a millennium before Pascal's birth in 1623 CE.
            </p>
          </div>
        </div>
      </div>

      {/* Binary Prosody Visualization */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-amber-50 text-center mb-4">
          Binary Meets Poetry
        </h2>
        <div className="w-32 h-1 bg-amber-300 mx-auto mb-12" />
        
        <div className="bg-purple-900/40 backdrop-blur-sm rounded-2xl border border-purple-700/50 p-8 shadow-2xl">
          <div className="space-y-6 font-mono">
            {[
              { binary: "1 0 1 0", sanskrit: "गुरु लघु गुरु लघु", meter: "Basic Pattern" },
              { binary: "1 1 0 1", sanskrit: "गुरु गुरु लघु गुरु", meter: "Variation A" },
              { binary: "0 1 1 0", sanskrit: "लघु गुरु गुरु लघु", meter: "Variation B" }
            ].map((pattern, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center justify-between gap-4 bg-purple-800/40 rounded-lg p-6 border border-purple-700/50 hover:border-amber-300/50 transition-all">
                <div className="text-amber-300 text-2xl">{pattern.binary}</div>
                <div className="text-amber-100 text-xl">⟺</div>
                <div className="text-amber-50 text-2xl">{pattern.sanskrit}</div>
                <div className="text-amber-300/70 text-sm italic">{pattern.meter}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Knowledge Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-amber-50 text-center mb-4">
          Core Concepts
        </h2>
        <div className="w-32 h-1 bg-amber-300 mx-auto mb-16" />
        
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          {/* Card 1 */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-300/20 to-purple-300/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative rounded-2xl bg-purple-900/60 backdrop-blur-sm border border-purple-700 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-amber-300/50 h-full">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">⏤</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-amber-300">
                  Guru & Laghu
                </h3>
              </div>
              <div className="space-y-4 text-amber-50/90 leading-relaxed">
                <div className="bg-purple-800/40 rounded-lg p-4 border border-purple-700/50">
                  <p className="text-amber-300 font-semibold mb-2">Laghu (⏤) — Light Syllable</p>
                  <p className="text-sm">Short vowel, typically one mora (mātrā). Quick to pronounce.</p>
                </div>
                <div className="bg-purple-800/40 rounded-lg p-4 border border-purple-700/50">
                  <p className="text-amber-300 font-semibold mb-2">Guru (—) — Heavy Syllable</p>
                  <p className="text-sm">Long vowel or consonant cluster, typically two morae. Takes longer to pronounce.</p>
                </div>
                <p className="text-sm pt-2 text-amber-100/70">
                  These fundamental units create all Sanskrit meters: Anushtubh, Indravajrā, Vasantatilakā, 
                  Mandākrāntā, Śārdūlavikrīḍita, and 200+ documented patterns.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-300/20 to-amber-300/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative rounded-2xl bg-purple-900/60 backdrop-blur-sm border border-purple-700 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-amber-300/50 h-full">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">△</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-amber-300">
                  Meru Prastara
                </h3>
              </div>
              <div className="space-y-4 text-amber-50/90 leading-relaxed">
                <p>
                  Named after Mount Meru (the cosmic mountain), this triangular arrangement of binomial 
                  coefficients predates Pascal's Triangle by over 1000 years.
                </p>
                <div className="bg-purple-800/40 rounded-lg p-4 border border-purple-700/50 font-mono text-center text-amber-300">
                  <div>1</div>
                  <div>1 1</div>
                  <div>1 2 1</div>
                  <div>1 3 3 1</div>
                  <div>1 4 6 4 1</div>
                  <div>1 5 10 10 5 1</div>
                </div>
                <p className="text-sm text-amber-100/70">
                  Each number represents ways to arrange guru/laghu, directly relating to (a+b)ⁿ expansions 
                  and combinatorial counting in metrical analysis.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-300/20 to-purple-300/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative rounded-2xl bg-purple-900/60 backdrop-blur-sm border border-purple-700 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-amber-300/50 h-full">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">⚙️</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-amber-300">
                  Pingala's Algorithms
                </h3>
              </div>
              <div className="space-y-4 text-amber-50/90 leading-relaxed">
                <p>
                  Ācārya Pingala (c. 3rd-2nd century BCE) developed sophisticated algorithms that modern 
                  computer scientists recognize as early binary systems.
                </p>
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="text-amber-300 text-xl mt-1">•</span>
                    <div>
                      <p className="font-semibold text-amber-300">Binary Enumeration</p>
                      <p className="text-sm text-amber-100/70">Mapping meters to binary strings (1/0 = guru/laghu)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-amber-300 text-xl mt-1">•</span>
                    <div>
                      <p className="font-semibold text-amber-300">Recursive Generation</p>
                      <p className="text-sm text-amber-100/70">Creating meter families through systematic rules</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-amber-300 text-xl mt-1">•</span>
                    <div>
                      <p className="font-semibold text-amber-300">Place-Value System</p>
                      <p className="text-sm text-amber-100/70">Positional notation for combinatorial counting</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-300/20 to-amber-300/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative rounded-2xl bg-purple-900/60 backdrop-blur-sm border border-purple-700 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-amber-300/50 h-full">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">📖</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-amber-300">
                  Classical Meters
                </h3>
              </div>
              <div className="space-y-3 text-amber-50/90">
                <p className="text-sm text-amber-100/70 mb-4">
                  Seven major chandas forms the foundation of Sanskrit prosody, each with distinct 
                  guru-laghu patterns and aesthetic qualities:
                </p>
                {[
                  { name: 'Anuṣṭubh', pattern: '8 syllables/quarter', usage: 'Bhagavad Gita' },
                  { name: 'Indravajrā', pattern: '11 syllables', usage: 'Epic poetry' },
                  { name: 'Upendravajrā', pattern: '11 syllables', usage: 'Classical verse' },
                  { name: 'Vasantatilakā', pattern: '14 syllables', usage: 'Spring themes' },
                  { name: 'Mandākrāntā', pattern: '17 syllables', usage: 'Slow, graceful' },
                  { name: 'Śārdūlavikrīḍita', pattern: '19 syllables', usage: 'Heroic tales' },
                  { name: 'Bhujangaprayāta', pattern: 'Serpentine', usage: 'Mystical texts' }
                ].map((meter, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-4 bg-purple-800/40 rounded p-3 border border-purple-700/50 hover:border-amber-300/50 transition-all group/item">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-amber-300 text-lg transition-transform group-hover/item:scale-125">•</span>
                      <span className="font-semibold group-hover/item:text-amber-300 transition-colors">{meter.name}</span>
                    </div>
                    <div className="text-xs text-amber-100/60 text-right">
                      <div>{meter.pattern}</div>
                      <div className="italic">{meter.usage}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl sm:text-5xl font-bold text-amber-50 text-center mb-4">
          Historical Timeline
        </h2>
        <div className="w-32 h-1 bg-amber-300 mx-auto mb-16" />
        
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-amber-300/30 transform -translate-x-1/2" />
          
          {[
            { date: "c. 3rd-2nd Century BCE", event: "Pingala authors Chandas Śāstra", desc: "First systematic treatise on prosody and binary patterns" },
            { date: "10th Century CE", event: "Halāyudha's Commentary", desc: "Elaborates Meru Prastara with detailed explanations" },
            { date: "12th Century CE", event: "Hemachandra discovers Fibonacci", desc: "Documents the sequence in Sanskrit metrics, 50 years before Fibonacci" },
            { date: "1623 CE", event: "Pascal's Birth", desc: "Pascal's Triangle appears in Europe, 1800+ years after Meru Prastara" }
          ].map((item, idx) => (
            <div key={idx} className={`flex items-center gap-8 mb-12 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`w-1/2 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <div className="bg-purple-900/60 backdrop-blur-sm rounded-xl border border-purple-700 p-6 hover:border-amber-300/50 transition-all">
                  <div className="text-amber-300 font-bold text-xl mb-2">{item.date}</div>
                  <div className="text-amber-50 text-lg font-semibold mb-2">{item.event}</div>
                  <div className="text-amber-100/70 text-sm">{item.desc}</div>
                </div>
              </div>
              <div className="relative z-10">
                <div className="w-6 h-6 rounded-full bg-amber-300 border-4 border-purple-900" />
              </div>
              <div className="w-1/2" />
            </div>
          ))}
        </div>
      </div>

     

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center border-t border-purple-700/50 pt-12">
          <p className="text-amber-100/70 text-lg mb-2">
            ॥ सत्यं वद । धर्मं चर ॥
          </p>
          <p className="text-amber-300/80 text-base italic mb-4">
            "Speak the truth. Walk the path of righteousness."
          </p>
          <p className="text-amber-300/50 text-sm">
            Ancient wisdom, timeless mathematics — Exploring the confluence of poetry and computation
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;