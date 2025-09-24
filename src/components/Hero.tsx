import React, { useEffect, useState } from 'react';
import { ChevronDown, Calendar, Clock } from 'lucide-react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlays */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/images/AI.jpeg')] bg-cover bg-center bg-no-repeat sm:bg-fixed" />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-transparent to-pink-900/30" />
      </div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden hidden sm:block pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 md:px-8 max-w-5xl mx-auto">
        {/* Hero Content */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Main Headline */}
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight tracking-tight drop-shadow-md">
            Master Your Workday:
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              Build 7 Smart & Intelligent AI Agents
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-2xl text-gray-200 mb-4 md:mb-6 max-w-3xl mx-auto leading-relaxed drop-shadow">
            In just <span className="text-purple-300 font-semibold">8 hours</span>, transform your productivity with AI
            <br />
            <span className="text-pink-300">With Vimal Daga Sir</span>
          </p>

          {/* Date & Time */}
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-6 md:mb-10">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 md:px-4 md:py-2 backdrop-blur">
              <Calendar className="w-4 h-4 text-purple-300" />
              <span className="text-xs md:text-sm text-gray-100/90">October 04–05, 2025</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 md:px-4 md:py-2 backdrop-blur">
              <Clock className="w-4 h-4 text-purple-300" />
              <span className="text-xs md:text-sm text-gray-100/90">4 hours/day • Live Online</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <a
              href="https://rzp.io/rzp/02YWmrZ"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 md:py-4 px-6 md:px-8 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span className="flex items-center gap-2">
                Register Now
                <div className="w-2 h-2 bg-white/90 rounded-full" />
              </span>
            </a>
            <button
              onClick={() => scrollToSection('about')}
              className="border-2 border-purple-300/80 text-purple-200 hover:bg-purple-300 hover:text-black font-semibold py-3 md:py-4 px-6 md:px-8 rounded-full transition-colors duration-300 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`mt-6 md:mt-10 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-4'}`}>
          <button
            onClick={() => scrollToSection('about')}
            className="mx-auto block animate-bounce text-gray-300 hover:text-purple-300 transition-colors duration-300"
            aria-label="Scroll to About section"
          >
            <ChevronDown size={24} className="md:w-[28px] md:h-[28px]" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;