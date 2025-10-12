import { useState } from "react";
import Navigation from "../components/Navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Send, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const ShlokAnalyzer = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! I'm your Vedic poet assistant. Share a Sanskrit shloka with me, and I'll analyze its chandas (meter), detect patterns, and explain its rhythmic structure. ॐ",
    },
  ]);
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeShlok = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setIsAnalyzing(true);

    try {
      // ✅ Call your backend API
      const response = await fetch("/api/analyze-shlok", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ shlok: userMessage }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch analysis");
      }

      const data = await response.json();

      // Assuming backend returns: { analysis: "your analysis text" }
      const analysis = data.analysis;

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: analysis },
      ]);

      toast.success("Analysis Complete", {
        description: "The chandas pattern has been identified!",
      });
    } catch (error) {
      console.error(error);
      toast.error("Error", {
        description: "Failed to fetch analysis from server.",
      });
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Apologies, I couldn't analyze the shloka right now. Please try again later.",
        },
      ]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      analyzeShlok();
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8 animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-accent animate-shimmer" />
              <h1 className="text-4xl font-heading font-bold gradient-gold">
                Shlok Analyzer
              </h1>
            </div>
            <p className="text-muted-foreground font-body">
              Analyze Sanskrit poetry, detect patterns, and classify Chandas instantly
            </p>
          </div>

          {/* Chat Interface */}
          <Card className="bg-card/70 backdrop-blur-sm border-accent/20 overflow-hidden">
            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  } animate-fade-in`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 text-secondary-foreground border border-accent/20"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-accent" />
                        </div>
                        <span className="text-xs font-body font-semibold text-accent">
                          Vedic Poet
                        </span>
                      </div>
                    )}
                    <p className="font-body text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                </div>
              ))}
              {isAnalyzing && (
                <div className="flex justify-start animate-fade-in">
                  <div className="max-w-[80%] rounded-lg p-4 bg-secondary/50 border border-accent/20">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-accent animate-shimmer" />
                      <span className="font-body text-sm text-muted-foreground">
                        Analyzing chandas pattern...
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="border-t border-border/30 p-4 bg-card/50">
              <div className="flex gap-3">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Paste your Sanskrit shloka here... (Use Devanagari script)"
                  className="min-h-[80px] bg-background/50 border-accent/30 focus:border-accent sanskrit"
                  disabled={isAnalyzing}
                />
                <Button
                  onClick={analyzeShlok}
                  disabled={!input.trim() || isAnalyzing}
                  size="icon"
                  className="h-[80px] w-[80px] bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 font-body">
                Press Enter to send • Shift+Enter for new line
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ShlokAnalyzer;