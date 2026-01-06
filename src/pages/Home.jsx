// Home.jsx - Mobile-First Responsive Design
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Moon, Sun, CheckCircle2, Sparkles } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Home = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div 
      className={`min-h-screen flex items-center justify-center p-4 sm:px-6 transition-all duration-500 ${
        isDark 
          ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" 
          : "bg-gradient-to-br from-blue-50 via-white to-purple-50"
      }`}
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-10 sm:top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full blur-3xl opacity-20 ${
          isDark ? "bg-blue-500" : "bg-blue-300"
        }`} />
        <div className={`absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-56 sm:w-96 h-56 sm:h-96 rounded-full blur-3xl opacity-20 ${
          isDark ? "bg-purple-500" : "bg-purple-300"
        }`} />
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className={`fixed top-4 sm:top-8 right-4 sm:right-8 p-2.5 sm:p-3 rounded-xl transition-all duration-300 backdrop-blur-sm z-50 ${
          isDark
            ? "bg-slate-800/80 hover:bg-slate-700/80 text-yellow-400 border border-slate-700/50"
            : "bg-white/80 hover:bg-white text-slate-700 shadow-lg border border-white/20"
        }`}
      >
        {isDark ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
      </button>

      {/* Main Card */}
      <Card
        className={`relative w-full max-w-md backdrop-blur-xl transition-all duration-500 border-0 overflow-hidden ${
          isDark
            ? "bg-slate-900/40 shadow-2xl shadow-blue-500/10"
            : "bg-white/70 shadow-2xl shadow-purple-500/10"
        }`}
      >
        {/* Gradient Border Effect */}
        <div className={`absolute inset-0 rounded-lg ${
          isDark 
            ? "bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20" 
            : "bg-gradient-to-br from-blue-400/20 via-transparent to-purple-400/20"
        } pointer-events-none`} />
        
        <CardContent className="relative p-6 sm:p-10 md:p-12 text-center space-y-6 sm:space-y-8">
          {/* Icon with Glow */}
          <div className="relative inline-block">
            <div className={`absolute inset-0 blur-2xl ${
              isDark ? "bg-blue-500/30" : "bg-blue-400/30"
            }`} />
            <CheckCircle2 
              className={`relative w-16 h-16 sm:w-20 sm:h-20 mx-auto ${
                isDark ? "text-blue-400" : "text-blue-600"
              }`} 
              strokeWidth={1.5} 
            />
          </div>

          {/* Title */}
          <div className="space-y-2 sm:space-y-3">
            <h1 className={`text-4xl sm:text-5xl font-bold tracking-tight ${
              isDark 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400" 
                : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
            }`}>
              TaskFlow
            </h1>
            <p className={`text-base sm:text-lg px-2 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
              Simplify your day, amplify your productivity
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3 sm:gap-4 pt-2 sm:pt-4">
            <Button
              onClick={() => navigate("/login")}
              className={`w-full h-12 sm:h-12 text-base font-medium rounded-xl transition-all duration-300 ${
                isDark
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white shadow-lg shadow-blue-500/30"
                  : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-purple-500/30"
              }`}
            >
              Get Started
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate("/register")}
              className={`w-full h-12 sm:h-12 text-base font-medium rounded-xl transition-all duration-300 ${
                isDark
                  ? "border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-slate-200"
                  : "border-slate-200 bg-white/50 hover:bg-white text-slate-700"
              }`}
            >
              Create Account
            </Button>
          </div>

          {/* Feature Hint */}
          <div className={`flex items-center justify-center gap-2 pt-2 sm:pt-4 text-xs sm:text-sm ${
            isDark ? "text-slate-500" : "text-slate-500"
          }`}>
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
            
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;