import React, { useState } from 'react';
import pingala from '../assets/pingala.png';
import h from '../assets/2.jpeg'
import j from '../assets/baudhayan.png'
import k from '../assets/bhaskaraII.jpg'
import l from '../assets/hemchandra.jpg'
import x from '../assets/kalidasa.jpg'
interface Sage {
  name: string;
  era: string;
  description: string;
  points: string[];
  image: string;
}

const sages: Sage[] = [
  {
    name: "Ācārya Pingala",
    era: "c. 3rd–2nd century BCE",
    description:
      "Traditionally credited with the earliest treatise on Sanskrit prosody, the Chandas Śāstra. Pingala presents metrical analysis using binary-like enumeration of syllable weights (guru/laghu), anticipates combinatorial methods, and lays foundations for the Meru Prastara (binomial coefficients).",
    points: [
      "Binary encoding of meters (guru ≈ 1, laghu ≈ 0).",
      "Enumeration algorithms for metrical patterns.",
      "Links to combinatorics and binomial expansions.",
    ],
    image: pingala,
  },
  {
    name: "Halāyudha",
    era: "10th century CE",
    description:
      "A noted commentator on Pingala's work. Halāyudha elaborates the Meru Prastara, the Indian counterpart of Pascal's Triangle, and clarifies procedures for generating binomial coefficients and counting metrical forms.",
    points: [
      "Systematic construction of Meru Prastara.",
      "Interpretation of binomial coefficients in prosody.",
      "Pedagogical exposition connecting poetry and arithmetic.",
    ],
    image: h,
  },
  {
    name: "Kedāra Bhaṭṭa",
    era: "c. 8th–10th century CE",
    description:
      "Author of Vṛttaratnākara, a seminal compendium on Sanskrit meters widely used for teaching. It catalogs meters, their laghu–guru patterns, and practical guidelines for recognition and recitation.",
    points: [
      "Comprehensive classification of meters.",
      "Accessible rules for students and poets.",
      "Bridges theory with traditional practice.",
    ],
    image: j,
  },
  {
    name: "Jayadeva & Later Poetic Tradition",
    era: "12th century CE and beyond",
    description:
      "Later poets and scholars reinforced metrical sophistication in works like Gīta Govinda, using intricate patterns such as Śārdūlavikrīḍita, Mandākrāntā, and Vasantatilakā, exemplifying how metrical knowledge permeated literature and music.",
    points: [
      "Showcases aesthetic power of metrical choice.",
      "Transmission of prosodic knowledge through the arts.",
      "Inspires modern study and computational analysis.",
    ],
    image: k,
  },
  {
    name: "Hemachandra",
    era: "12th century CE",
    description:
      "A Jain polymath who, while studying Sanskrit meters, described the same numerical sequence later known as the Fibonacci numbers in Europe. His insights linked linguistic rhythm to mathematical growth patterns.",
    points: [
      "Early formulation of Fibonacci-like sequence.",
      "Applied prosodic analysis to combinatorics.",
      "Unified poetic meter with mathematical recursion.",
    ],
    image: l,
  },
  {
    name: "Bhāskara II (Bhāskarācārya)",
    era: "12th century CE",
    description:
      "Renowned mathematician and astronomer whose work in the Lilāvati and Bijagaṇita shows deep continuity with Pingala's combinatorial ideas. His elegant problems often use poetic and metrical phrasing.",
    points: [
      "Linked poetic rhythm with mathematical puzzles.",
      "Expanded combinatorial reasoning in Indian tradition.",
      "Showed harmony between mathematics and art.",
    ],
    image: x,
  },
];

interface SageCardProps {
  sage: Sage;
  index: number;
}

const SageCard: React.FC<SageCardProps> = ({ sage, index }) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex ${isEven ? 'flex-row' : 'flex-row-reverse'} gap-8 items-center mb-16 group`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div
        className="w-1/2 relative rounded-lg overflow-hidden border border-purple-700 transition-all duration-500"
        style={{
          boxShadow: isHovered
            ? '0 0 40px rgba(251, 191, 36, 0.4)'
            : '0 8px 16px rgba(0, 0, 0, 0.4)',
        }}
      >
        <div className="aspect-[4/5] relative">
          <img
            src={sage.image}
            alt={sage.name}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isHovered ? 'scale-110 blur-sm' : 'scale-100 blur-0'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-900/40 to-transparent" />
          
          {/* Name overlay on image */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="font-serif text-3xl text-amber-50 font-bold mb-2">
              {sage.name}
            </h3>
            <p className="font-serif text-amber-300 text-base italic">
              {sage.era}
            </p>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="w-1/2 flex flex-col justify-center space-y-6">
        <div>
          <h3 className="font-serif text-4xl text-amber-300 font-bold mb-3 transition-all duration-300">
            {sage.name}
          </h3>
          <p className="font-serif text-amber-300/80 text-lg mb-6 italic">
            {sage.era}
          </p>

          <p className="font-serif text-amber-50 text-lg leading-relaxed">
            {sage.description}
          </p>
        </div>

        <div className="space-y-4 pt-4">
          {sage.points.map((point, idx) => (
            <div key={idx} className="flex items-start gap-4 group/point">
              <span className="text-amber-300 text-2xl mt-1 transition-all duration-300 group-hover/point:scale-125">
                •
              </span>
              <p className="font-serif text-amber-50/90 text-base leading-relaxed flex-1 transition-all duration-300 group-hover/point:text-amber-50">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Sages: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-purple-800 py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="font-serif text-6xl text-amber-50 font-bold mb-4">
            Ancient Sanskrit Prosody Scholars
          </h1>
          <div className="w-32 h-1 bg-amber-300 mx-auto mb-6" />
          <p className="font-serif text-amber-300 text-xl">
            Masters of Metrics and Mathematical Poetry
          </p>
        </div>

        <div className="space-y-8">
          {sages.map((sage, idx) => (
            <SageCard key={idx} sage={sage} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sages;