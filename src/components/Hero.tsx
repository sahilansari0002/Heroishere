import React, { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPos = (clientX / innerWidth - 0.5) * 20;
      const yPos = (clientY / innerHeight - 0.5) * 20;
      
      heroRef.current.style.transform = `translate(${xPos}px, ${yPos}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* AI Core Sphere */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-96 h-96 rounded-full bg-gradient-to-r from-emerald-400/20 to-teal-500/20 animate-pulse"></div>
          <div className="absolute inset-8 rounded-full border-2 border-emerald-400/30 animate-spin"></div>
          <div className="absolute inset-16 rounded-full border border-teal-400/40 animate-spin" style={{ animationDirection: 'reverse' }}></div>
        </div>

        {/* Floating Data Shards */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-emerald-400/60 transform rotate-45 animate-float"
            style={{
              top: `${20 + Math.random() * 60}%`,
              left: `${10 + Math.random() * 80}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          ></div>
        ))}

        {/* Neural Network Nodes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`node-${i}`}
            className="absolute w-2 h-2 bg-teal-400 rounded-full animate-ping"
            style={{
              top: `${30 + Math.random() * 40}%`,
              left: `${20 + Math.random() * 60}%`,
              animationDelay: `${i * 0.3}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Hero Content */}
      <div ref={heroRef} className="container mx-auto px-6 text-center relative z-10 transition-transform duration-100">
        <div className="max-w-4xl mx-auto">
          {/* Profile Photo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 p-1 animate-pulse">
                <div className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden ${
                  isDark ? 'bg-slate-800' : 'bg-white'
                }`}>
                  <img
  src="/farha.jpeg"
  alt="Profile"
  className="w-full h-full object-cover rounded-full transition-transform duration-500 hover:scale-110"
/>

                </div>
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
              Hi, I'm Farha Kousar
            </h1>
            <h2 className={`text-xl md:text-3xl lg:text-4xl font-semibold mb-6 ${
              isDark ? 'text-white/90' : 'text-gray-800'
            }`}>
              AIML Engineer & Data Scientist
            </h2>
            <p className={`text-lg md:text-xl max-w-2xl mx-auto leading-relaxed ${
              isDark ? 'text-white/70' : 'text-gray-600'
            }`}>
              Transforming data into actionable insights and building intelligent solutions that drive innovation and impact.
            </p>
          </div>

          {/* Floating Skills Cube */}
          <div className="mb-12 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-r from-emerald-400/20 to-teal-500/20 rounded-lg transform rotate-12 animate-float border border-emerald-400/30">
                <div className="absolute inset-4 bg-slate-800/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-emerald-400 font-bold text-sm">Python</div>
                    <div className="text-teal-400 font-bold text-sm">ML</div>
                    <div className="text-cyan-400 font-bold text-sm">AI</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-400/25"
            >
              <span className="relative z-10">Hire Me</span>
              <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
            
            <div className="flex gap-4">
              <a
                href="https://github.com/FarhaKousar1601"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-400/25 group"
              >
                <svg className="w-6 h-6 text-white group-hover:text-emerald-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              
              <a
                href="https://www.linkedin.com/in/farhakousar/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-emerald-400/25 group"
              >
                <svg className="w-6 h-6 text-white group-hover:text-emerald-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Download Resume */}
          <a
            href="/resume.pdf"
            download="Farha_Kousar_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 hover:scale-105 group"
          >
            <svg className="w-5 h-5 text-emerald-400 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className={`group-hover:text-emerald-400 transition-colors ${
              isDark ? 'text-white' : 'text-gray-800'
            }`}>Download Resume</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
