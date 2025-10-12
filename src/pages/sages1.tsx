import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Sparkles, BookOpen, Calculator, Feather, Star } from "lucide-react";

interface Sage {
  name: string;
  era: string;
  title: string;
  contributions: string[];
  quote: string;
  icon: React.ReactNode;
}

const sages: Sage[] = [
  {
    name: "Pingala",
    era: "circa 300-200 BCE",
    title: "Father of Prosody & Binary Systems",
    contributions: [
      "Authored Chandaḥśāstra, the foundational text on Sanskrit prosody",
      "Developed the first known description of binary number systems",
      "Created the Meru Prastara (Pascal's Triangle) for meter analysis",
      "Systematically enumerated prosodic patterns using combinatorics"
    ],
    quote: "The patterns of chandas reveal the mathematical structure of the universe",
    icon: <BookOpen className="w-8 h-8 text-accent" />
  },
  {
    name: "Panini",
    era: "circa 500 BCE",
    title: "Master of Sanskrit Grammar",
    contributions: [
      "Created Ashtadhyayi, the most comprehensive grammar of any language",
      "Developed formal production rules predating computer science concepts",
      "Established the foundation for linguistic analysis",
      "Influenced modern computational linguistics"
    ],
    quote: "Through perfect grammar, one attains perfect understanding",
    icon: <Feather className="w-8 h-8 text-accent" />
  },
  {
    name: "Kalidasa",
    era: "circa 4th-5th century CE",
    title: "Greatest Sanskrit Poet",
    contributions: [
      "Composed timeless works like Meghaduta and Shakuntala",
      "Mastered all forms of chandas in his poetry",
      "Set the standard for literary excellence in Sanskrit",
      "Seamlessly blended mathematical precision with poetic beauty"
    ],
    quote: "मधुरं मधुरं वपुरस्य विभोः - Sweetness upon sweetness is the form of the divine",
    icon: <Sparkles className="w-8 h-8 text-accent" />
  },
  {
    name: "Aryabhata",
    era: "476-550 CE",
    title: "Astronomer & Mathematician",
    contributions: [
      "Wrote Aryabhatiya, covering mathematics and astronomy",
      "Calculated π accurately and understood place-value system",
      "Described planetary motions and eclipses",
      "Connected mathematical patterns with celestial rhythms"
    ],
    quote: "Mathematics is the language with which the cosmos speaks",
    icon: <Calculator className="w-8 h-8 text-accent" />
  },
  {
    name: "Bhaskaracharya",
    era: "1114-1185 CE",
    title: "Master Mathematician",
    contributions: [
      "Authored Lilavati and Bijaganita on arithmetic and algebra",
      "Developed differential calculus concepts",
      "Solved equations involving zero and infinity",
      "Applied mathematics to astronomical calculations"
    ],
    quote: "The poet's meter and the mathematician's equation both seek harmony",
    icon: <Star className="w-8 h-8 text-accent" />
  },
  {
    name: "Valmiki",
    era: "circa 500 BCE",
    title: "Adi Kavi - First Poet",
    contributions: [
      "Composed the Ramayana, the first Sanskrit kavya",
      "Invented the anuṣṭubh meter accidentally through grief",
      "Established the tradition of epic poetry",
      "Demonstrated how emotion transforms into metrical structure"
    ],
    quote: "मा निषाद प्रतिष्ठां त्वमगमः शाश्वतीः समाः - The first shloka, born from compassion",
    icon: <Feather className="w-8 h-8 text-accent" />
  }
];

const IndianSages1 = () => {
  return (
    <div className="min-h-screen pb-12">
      <Navigation />
      
      <div className="pt-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-fade-in">
            <Sparkles className="w-12 h-12 mx-auto mb-4 text-accent animate-float" />
            <h1 className="text-4xl font-heading font-bold mb-4 gradient-gold">
              Indian Sages & Scholars
            </h1>
            <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
              Luminaries who shaped mathematics, literature, and prosody
            </p>
          </div>

          <div className="space-y-8">
            {sages.map((sage, index) => (
              <Card 
                key={index}
                className="p-8 bg-card/70 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all duration-300 hover:shadow-2xl animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Icon Section */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-glow-pulse">
                      {sage.icon}
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex-grow">
                    <div className="mb-4">
                      <h2 className="text-3xl font-heading font-bold gradient-gold mb-2">
                        {sage.name}
                      </h2>
                      <p className="text-sm text-muted-foreground font-body">
                        {sage.era}
                      </p>
                      <p className="text-lg text-accent font-body font-semibold mt-1">
                        {sage.title}
                      </p>
                    </div>

                    {/* Contributions */}
                    <div className="mb-4">
                      <h3 className="text-sm font-heading font-semibold text-foreground mb-2">
                        Key Contributions:
                      </h3>
                      <ul className="space-y-2">
                        {sage.contributions.map((contribution, i) => (
                          <li key={i} className="flex items-start gap-2 font-body text-sm text-muted-foreground">
                            <span className="text-accent mt-1">•</span>
                            <span>{contribution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Quote */}
                    <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-accent">
                      <p className="font-body text-sm italic text-foreground/80 leading-relaxed">
                        "{sage.quote}"
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Closing Note */}
          <Card className="mt-12 p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-accent/30">
            <div className="text-center">
              <Sparkles className="w-10 h-10 mx-auto mb-4 text-accent animate-shimmer" />
              <h3 className="text-2xl font-heading font-semibold mb-3 gradient-gold">
                The Legacy Continues
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                These brilliant minds demonstrated that poetry and mathematics are not separate 
                disciplines but interconnected expressions of universal patterns. Their work continues 
                to inspire scholars, mathematicians, and poets worldwide, proving that the search 
                for beauty and truth transcends cultural and temporal boundaries.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default IndianSages1;
