import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Triangle, Sparkles } from "lucide-react";

const KnowledgeDashboard = () => {
  const [selectedPascalRow, setSelectedPascalRow] = useState<number | null>(null);

  // Generate Pascal's Triangle
  const generatePascalTriangle = (rows: number) => {
    const triangle: number[][] = [];
    for (let i = 0; i < rows; i++) {
      triangle[i] = [];
      for (let j = 0; j <= i; j++) {
        if (j === 0 || j === i) {
          triangle[i][j] = 1;
        } else {
          triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
        }
      }
    }
    return triangle;
  };

  // Generate Fibonacci Sequence
  const generateFibonacci = (count: number) => {
    const sequence = [0, 1];
    for (let i = 2; i < count; i++) {
      sequence[i] = sequence[i - 1] + sequence[i - 2];
    }
    return sequence;
  };

  const pascalTriangle = generatePascalTriangle(10);
  const fibonacci = generateFibonacci(15);

  return (
    <div className="min-h-screen pb-12">
      <Navigation />
      
      <div className="pt-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Triangle className="w-8 h-8 text-accent animate-float" />
              <h1 className="text-4xl font-heading font-bold gradient-gold">
                Knowledge Dashboard
              </h1>
            </div>
            <p className="text-xl text-muted-foreground font-body">
              Explore the mathematics of rhythm and the rhythm of mathematics
            </p>
          </div>

          <Tabs defaultValue="pascal" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-card/70 backdrop-blur-sm">
              <TabsTrigger value="pascal" className="font-body">Pascal's Triangle</TabsTrigger>
              <TabsTrigger value="fibonacci" className="font-body">Fibonacci</TabsTrigger>
              <TabsTrigger value="meru" className="font-body">Meru Prastara</TabsTrigger>
              <TabsTrigger value="pingala" className="font-body">Pingala Models</TabsTrigger>
            </TabsList>

            <TabsContent value="pascal">
              <Card className="p-8 bg-card/70 backdrop-blur-sm border-accent/20">
                <h3 className="text-2xl font-heading font-semibold mb-4 gradient-gold">
                  Pascal's Triangle
                </h3>
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  Click on any row to explore its patterns. Pascal's Triangle was known in India 
                  as the Meru Prastara (Mountain Array) centuries before Pascal's birth.
                </p>
                
                <div className="flex flex-col items-center space-y-2 py-8">
                  {pascalTriangle.map((row, i) => (
                    <div key={i} className="flex gap-2 animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                      {row.map((num, j) => (
                        <button
                          key={j}
                          onClick={() => setSelectedPascalRow(i)}
                          className={`w-12 h-12 rounded-lg flex items-center justify-center font-body font-medium text-sm transition-all duration-300 ${
                            selectedPascalRow === i
                              ? "bg-accent text-accent-foreground glow-box scale-110"
                              : "bg-secondary/50 text-secondary-foreground hover:bg-accent/50 hover:scale-105"
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>

                {selectedPascalRow !== null && (
                  <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-accent/30 animate-fade-in">
                    <p className="font-body text-sm">
                      <span className="font-semibold text-accent">Row {selectedPascalRow}:</span>{" "}
                      Sum = {pascalTriangle[selectedPascalRow].reduce((a, b) => a + b, 0)} (2^{selectedPascalRow})
                      <br />
                      <span className="text-muted-foreground">
                        This row represents the number of chandas combinations possible with {selectedPascalRow} syllables.
                      </span>
                    </p>
                  </div>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="fibonacci">
              <Card className="p-8 bg-card/70 backdrop-blur-sm border-accent/20">
                <h3 className="text-2xl font-heading font-semibold mb-4 gradient-gold">
                  Fibonacci Sequence
                </h3>
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  The Fibonacci sequence appears naturally in Sanskrit prosody. Each number represents 
                  possible meter combinations, connecting poetry with natural mathematical patterns.
                </p>
                
                <div className="grid grid-cols-5 gap-4 py-8">
                  {fibonacci.map((num, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex flex-col items-center justify-center border border-accent/30 hover:scale-105 transition-transform cursor-pointer animate-fade-in"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <span className="text-2xl font-heading font-bold text-accent">
                        {num}
                      </span>
                      <span className="text-xs text-muted-foreground font-body">
                        F({i})
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-accent/30">
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-accent">Connection to Chandas:</span> The Fibonacci 
                    sequence determines the number of possible rhythmic patterns in Sanskrit meters. For n 
                    syllables, F(n+1) represents possible arrangements of light and heavy syllables.
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="meru">
              <Card className="p-8 bg-card/70 backdrop-blur-sm border-accent/20">
                <h3 className="text-2xl font-heading font-semibold mb-4 gradient-gold">
                  Meru Prastara (Mountain Array)
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  The ancient Indian name for Pascal's Triangle, used by Pingala to analyze chandas. 
                  The "mountain" shape represents the expanding possibilities of prosodic patterns.
                </p>
                
                <div className="mt-8 p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-accent/30">
                  <div className="flex items-start gap-4">
                    <Sparkles className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div className="font-body text-sm leading-relaxed space-y-2">
                      <p>
                        <span className="font-semibold text-accent">Historical Note:</span> Pingala's 
                        Chandaḥśāstra (circa 200 BCE) described this pattern for analyzing Sanskrit meters.
                      </p>
                      <p>
                        Each row represents the coefficients for binomial expansion, which directly 
                        corresponds to the number of ways to arrange syllables in chandas.
                      </p>
                      <p>
                        The Meru Prastara demonstrates how ancient Indian mathematicians understood 
                        combinatorics through the lens of poetry and prosody.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="pingala">
              <Card className="p-8 bg-card/70 backdrop-blur-sm border-accent/20">
                <h3 className="text-2xl font-heading font-semibold mb-4 gradient-gold">
                  Pingala's Models
                </h3>
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  Pingala's systematic approach to prosody laid the foundation for combinatorics 
                  and binary number systems, centuries before their formal discovery in the West.
                </p>

                <div className="space-y-6">
                  <div className="p-6 bg-secondary/30 rounded-lg border border-accent/20">
                    <h4 className="font-heading font-semibold text-lg mb-3 text-accent">
                      Binary System in Chandas
                    </h4>
                    <div className="grid grid-cols-2 gap-4 font-body text-sm">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">⏑</span>
                        <span className="text-muted-foreground">Laghu (Light) = 0</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">–</span>
                        <span className="text-muted-foreground">Guru (Heavy) = 1</span>
                      </div>
                    </div>
                    <p className="mt-4 text-muted-foreground">
                      This binary representation allowed systematic enumeration of all possible meters.
                    </p>
                  </div>

                  <div className="p-6 bg-secondary/30 rounded-lg border border-accent/20">
                    <h4 className="font-heading font-semibold text-lg mb-3 text-accent">
                      Combinatorial Principles
                    </h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      Pingala systematically enumerated all possible chandas patterns using what we 
                      now recognize as combinatorial techniques. For n syllables, he could calculate 
                      2^n possible patterns, each creating a unique rhythmic structure.
                    </p>
                  </div>

                  <div className="p-6 bg-primary/10 rounded-lg border border-accent/30">
                    <div className="flex items-start gap-4">
                      <Sparkles className="w-6 h-6 text-accent flex-shrink-0 mt-1 animate-shimmer" />
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        <span className="font-semibold text-accent">Legacy:</span> Pingala's work 
                        predates similar discoveries in Western mathematics by over a millennium, 
                        demonstrating the sophisticated mathematical understanding embedded in 
                        Sanskrit prosody.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeDashboard;
