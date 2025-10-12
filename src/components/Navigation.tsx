import { Link, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-card/80 border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Sparkles className="w-6 h-6 text-accent animate-shimmer" />
            <span className="text-xl font-heading font-semibold gradient-gold">
              Chandas Analyzer
            </span>
          </Link>
          
          <div className="flex gap-6">
            <Link
              to="/"
              className={`font-body text-sm transition-all duration-300 ${
                isActive("/")
                  ? "text-accent glow-text font-medium"
                  : "text-muted-foreground hover:text-accent"
              }`}
            >
              Home
            </Link>
            <Link
              to="/shlok-analyzer"
              className={`font-body text-sm transition-all duration-300 ${
                isActive("/shlok-analyzer")
                  ? "text-accent glow-text font-medium"
                  : "text-muted-foreground hover:text-accent"
              }`}
            >
              Shlok Analyzer
            </Link>
            <Link
              to="/knowledge-dashboard"
              className={`font-body text-sm transition-all duration-300 ${
                isActive("/knowledge-dashboard")
                  ? "text-accent glow-text font-medium"
                  : "text-muted-foreground hover:text-accent"
              }`}
            >
              Knowledge Dashboard
            </Link>
            <Link
              to="/indian-sages"
              className={`font-body text-sm transition-all duration-300 ${
                isActive("/indian-sages")
                  ? "text-accent glow-text font-medium"
                  : "text-muted-foreground hover:text-accent"
              }`}
            >
              Indian Sages
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
